export const studies = [
  {
    id: "brightstar",
    organization: "Brightstar Global Solutions",
    role: "AI Innovation Intern",
    category: "Computer vision",
    title: "Making a tablet scanner fast enough for the field",
    summary: "I worked with five senior stakeholders to shape a tablet-to-cloud scanner, built the vision pipeline and cut median server latency from 2.41 s to 0.84 s.",
    sections: [
      ["The constraint", "A tablet scan had to make a round trip to the cloud and return a result quickly enough for a live demo. I helped shape scanner requirements and presented architecture and benchmark results every week to five senior stakeholders."],
      ["What I shipped", "I built a seven-stage pipeline with Python, OpenCV and ONNX Runtime. The team adopted its interfaces across Python, Kotlin and Dart. I deployed the FastAPI service on Azure Databricks for the World Lottery Summit demo."],
      ["How I measured it", "Batched CNN inference and infrastructure changes brought median server latency down by 65%. I benchmarked 276 images and tracked the team’s F1 improvement from 0.87 to 0.97."],
    ],
    stack: ["Python", "OpenCV", "ONNX Runtime", "FastAPI", "Azure Databricks"],
  },
  {
    id: "sharkninja",
    organization: "SharkNinja via Questrom Consulting Lab",
    role: "Tech Consultant",
    category: "Enterprise AI",
    title: "Making AI project reviews auditable",
    summary: "I worked with stakeholders to consolidate a fragmented review process into one app, with people responsible for the final decision.",
    sections: [
      ["The constraint", "The client needed one place for employees to submit AI projects and for reviewers to assess them. The app also had to work within the client’s existing platform and access controls."],
      ["What I shipped", "I deployed a Streamlit app on Snowflake and worked with platform administrators to integrate Claude through the approved AI gateway."],
      ["How I made it reviewable", "I versioned the rubrics, validated model responses and computed scores deterministically. Idempotent inference made repeat requests safe, and a human reviewer retained control of the decision."],
    ],
    stack: ["Streamlit", "Snowflake", "Claude", "Response validation"],
  },
  {
    id: "maverick",
    organization: "Maverick Partners",
    role: "Software Engineer",
    category: "Retrieval systems",
    title: "Cutting the cost of a 10 GB document assistant",
    summary: "I built ingestion and retrieval for a technical document corpus, then led a migration that more than halved infrastructure costs.",
    sections: [
      ["The constraint", "The assistant needed to retrieve relevant material from a 10 GB technical document corpus. The search infrastructure had to justify its operating cost."],
      ["What I shipped", "I built the ingestion and retrieval workflows with Node.js, Express, S3 and Lambda. I proposed and led the move from OpenSearch to Aurora Serverless."],
      ["The outcome", "The migration cut infrastructure costs by more than 50% while preserving the assistant’s retrieval functionality."],
    ],
    stack: ["RAG", "Node.js", "AWS S3", "AWS Lambda", "Aurora Serverless"],
  },
];
