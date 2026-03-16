"""
Lightweight RAG for metric dictionary.
Uses cosine similarity on TF-IDF vectors — zero cost, zero infra.
For production at scale, swap embed() with Anthropic embeddings + Qdrant.
"""
from __future__ import annotations
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


METRIC_DICTIONARY: list[dict] = [
    {
        "id": "pcr",
        "name": "Publish Conversion Rate (PCR)",
        "formula": "PCR = (Published ÷ Created) × 100",
        "definition": "Of all AI-generated outputs, what fraction reaches a live audience. This is the most critical funnel metric — a low PCR signals editorial bottleneck or workflow gap.",
        "target": ">= 5%",
        "current": "0.74%",
        "status": "critical",
    },
    {
        "id": "car",
        "name": "Content Amplification Ratio (CAR)",
        "formula": "CAR = Created Count ÷ Uploaded Count",
        "definition": "For every 1 video uploaded, how many outputs does Frammer AI generate? This is Frammer's core value promise — content multiplied by AI.",
        "target": ">= 3×",
        "current": "3.35×",
        "status": "healthy",
    },
    {
        "id": "pyr",
        "name": "Processing Yield Rate (PYR)",
        "formula": "PYR = Created Duration (hrs) ÷ Uploaded Duration (hrs)",
        "definition": "Duration-based version of CAR. More nuanced because a 1hr upload producing 1.68hrs of output is different to a 1min upload producing 1.68 short clips.",
        "target": ">= 1.5×",
        "current": "1.68×",
        "status": "healthy",
    },
    {
        "id": "mgr",
        "name": "Monthly Growth Rate (MGR)",
        "formula": "MGR = (Current Month Uploads − Prior Month) ÷ Prior Month × 100",
        "definition": "Month-over-month percentage change in upload volume. Three zero-publish months (Mar, Jul, Sep 2025) represent critical editorial gaps.",
        "target": "> 0% (positive MoM growth)",
        "current": "+37.4% (Feb 2026)",
        "status": "healthy",
    },
    {
        "id": "itpe",
        "name": "Input Type Publish Efficiency (ITPE)",
        "formula": "ITPE = Published ÷ Created × 100 [per input type]",
        "definition": "PCR broken down by content category. Discussion-show leads at 3.80%. Knowing which formats convert best guides editorial prioritisation.",
        "target": "Maximise for high-value types",
        "current": "Best: Discussion-show 3.80%; Worst: Press conference 0.21%",
        "status": "warning",
    },
    {
        "id": "otds",
        "name": "Output Type Diversity Score (OTDS)",
        "formula": "OTDS = (Distinct output types used ÷ 5 total) × 100",
        "definition": "Measures breadth of Frammer feature utilisation. My Key Moments achieves 2.59% PCR — users requesting this format have stronger publish intent.",
        "target": "All 5 types active",
        "current": "5/5 active; best PCR: My Key Moments 2.59%",
        "status": "healthy",
    },
    {
        "id": "upi",
        "name": "User Productivity Index (UPI)",
        "formula": "UPI = Created Count ÷ Uploaded Count [per user]",
        "definition": "Per-user output efficiency. A high UPI means the user is leveraging all Frammer features. A low UPI (near 1.0) suggests basic usage only.",
        "target": ">= 3×",
        "current": "Range: 1.47× – 4.88×; Top: Anamika Singh 4.88×",
        "status": "warning",
    },
    {
        "id": "pdi",
        "name": "Platform Diversity Index (PDI)",
        "formula": "PDI = (Active platforms ÷ 8 total) × 100",
        "definition": "Distribution breadth across platforms. Channel D publishes to YouTube + Reels + Shorts + Facebook. Most channels have 0 platforms active.",
        "target": ">= 3 platforms per active channel",
        "current": "Best: Channel D — 5 platforms",
        "status": "warning",
    },
    {
        "id": "lci",
        "name": "Language Coverage Index (LCI)",
        "formula": "LCI = Non-primary language uploads ÷ Total × 100",
        "definition": "Multilingual reach. English 59%, Hindi 40%. Only 4 other languages with 1 upload each. Expanding Hindi publishing could unlock significant audience.",
        "target": "> 2 active languages at scale",
        "current": "English 59%, Hindi 40%; 6 languages total",
        "status": "warning",
    },
    {
        "id": "dcs",
        "name": "Data Completeness Score (DCS)",
        "formula": "DCS = (Complete rows ÷ Total rows) × 100 [per field]",
        "definition": "Data governance health. Team Name at 0.7% completeness is the most urgent fix — team-level segmentation is blocked without it.",
        "target": "> 95% per critical field",
        "current": "~80% overall; Team Name: 0.7% (CRITICAL)",
        "status": "critical",
    },
]


class MetricRAG:
    def __init__(self):
        docs = [
            f"{m['name']} {m['definition']} {m['formula']}"
            for m in METRIC_DICTIONARY
        ]
        self._vectorizer = TfidfVectorizer(ngram_range=(1, 2), stop_words="english")
        self._matrix = self._vectorizer.fit_transform(docs)
        self._docs = METRIC_DICTIONARY

    def search(self, query: str, top_k: int = 3) -> list[dict]:
        qvec = self._vectorizer.transform([query])
        scores = cosine_similarity(qvec, self._matrix)[0]
        top = np.argsort(scores)[::-1][:top_k]
        results = []
        for idx in top:
            if scores[idx] > 0.05:
                results.append({**self._docs[idx], "score": round(float(scores[idx]), 3)})
        return results


# Singleton
_rag: MetricRAG | None = None


def get_rag() -> MetricRAG:
    global _rag
    if _rag is None:
        _rag = MetricRAG()
    return _rag
