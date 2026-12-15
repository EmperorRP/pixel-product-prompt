import { env, pipeline } from "@huggingface/transformers";
import { projectFacts } from "./projectKnowledge";

env.allowLocalModels = false;
if (env.backends.onnx.wasm) {
  env.backends.onnx.wasm.numThreads = 1;
  env.backends.onnx.wasm.proxy = false;
}

const examples = projectFacts.flatMap((fact) => fact.questions.map((text) => ({ id: fact.id, text })));

async function makeIndex() {
  const encoder = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
    device: "wasm",
    dtype: "q8",
    revision: "751bff37182d3f1213fa05d7196b954e230abad9",
  });
  const vectors = await encoder(examples.map((example) => example.text), { pooling: "mean", normalize: true });
  return { encoder, rows: vectors.tolist() as number[][] };
}

let index: ReturnType<typeof makeIndex> | undefined;

self.onmessage = async (event: MessageEvent<string>) => {
  try {
    index ??= makeIndex();
    const { encoder, rows } = await index;
    const output = await encoder(event.data, { pooling: "mean", normalize: true });
    const [query] = output.tolist() as number[][];
    const scores = new Map<string, number>();

    for (const [position, row] of rows.entries()) {
      const { id } = examples[position];
      const similarity = row.reduce((sum, value, dimension) => sum + value * query[dimension], 0);
      scores.set(id, Math.max(scores.get(id) ?? -1, similarity));
    }

    const [best, alternative] = Array.from(scores).sort((left, right) => right[1] - left[1]);
    const verified = best && best[1] >= 0.68 && best[1] - (alternative?.[1] ?? 0) >= 0.045;
    self.postMessage(verified ? { id: best[0] } : { id: null });
  } catch {
    index = undefined;
    self.postMessage({ unavailable: true });
  }
};
