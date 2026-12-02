# Content sources

Every factual claim on the site, mapped to its source. Two sources only:
**CV** = the validated CV (LaTeX sections, kept private; line numbers as of 2026-11-24) and
**README** = `github.com/Layeser/ai-portfolio/<project>/README.md` (line numbers as of 2026-11-24).
The English and French texts state the same facts; each row covers both.

## Identity and hero (`src/content/en.ts`, `fr.ts`, `site.ts`)
| Claim | Source |
|---|---|
| Sekou Kaba, AI Engineer / Machine Learning Engineer | CV header l.1 |
| Availability: immediate; permanent, fixed-term or freelance | CV v3 header ("Disponibilité : immédiatement", changed by Sekou on 2026-12-01); contract types confirmed by Sekou on 2026-11-30 (CDI, CDD, freelance) |
| Lille / Paris | CV header l.4 (Lille) and l.10 (mobility Hauts-de-France and Île-de-France); only "Lille, France" is published as a location |
| Email, LinkedIn, GitHub | CV header l.6–9 |
| Hugging Face (huggingface.co/layeser) | Account created by Sekou on 2026-11-26; models, dataset and Space published on 2026-11-30 |
| 1st / 13 teams, Kaggle text-to-motion retrieval | CV projects l.3; README text-to-motion-retrieval l.7–10 |
| CVPR 2027, first-author paper under review | CV experience l.20 |
| 2 M transactions, fraud detection for a microfinance institution | CV experience l.3, l.6 |
| Hero line (option a) | Derived from CV profile l.2 ("de la donnée au déploiement et au suivi en production"); validated by Sekou on 2026-11-24 |

## Experience (`src/content/career.ts`)
| Claim | Source |
|---|---|
| PropulsAI for Crédit Rural de Guinée, Data & AI Engineer, freelance part-time, Jan–Sep 2026, remote | CV experience l.3–4 |
| PR-AUC 0.87 on 2 M transactions; rule alerts recovered, uncovered fraud found | CV experience l.6 |
| Cost-based alert threshold | CV experience l.7 |
| LangGraph / MCP agents for auditors | CV experience l.8 |
| Ingestion 2010–2026, SQL Server CDC, Debezium, Kafka | CV experience l.9 |
| MLflow, DVC, Evidently, Docker; stack list | CV experience l.10, l.12 |
| "Confidential, no public code" | Client work: no repository exists (brief §4.2) |
| IRCICA · CRIStAL (UMR 9189, CNRS, Université de Lille), Lille | CV experience l.14 |
| AI Researcher, end-of-studies internship, Jun–Sep 2026, four bullets (architecture, linear attention, 81.75 % CIFAR-10-DVS +0.65 pt, CVPR 2027) | CV experience l.15–20 |
| Research highlight "linear-complexity attention" | CV experience l.18; no title, method name or figure published (double-blind review) |
| Computer Vision Engineer, M1 internship, May–Aug 2025, four bullets (no cameras in operation, ~28,000 images, YOLOv7 tiny AP 0.92, sensors) | CV experience l.22–27; stack l.29 |
| Stellantis, AI Engineer, internship / gap year / fixed-term contract, Jun 2023–Aug 2024, Casablanca | CV experience l.31–32 |
| RAG 15+ users; hybrid TF-IDF + vector retrieval; role-based access; evaluation (92 % on 200 real questions, 96 % on 1,000 synthetic, 100 % refusal on 200 out-of-corpus); invoice extraction 93 % exact on 500; sales forecasting; Power BI reporting; stack incl. FAISS, Docker | CV experience (Stellantis bullets) + details confirmed by Sekou on 2026-11-24 (evaluation protocol; vector store FAISS) |
| Idus Capital, private-equity fund, Data Scientist internship, Jun–Aug 2022; ~500 companies; due diligence; Power BI | CV experience l.41–45 |

## Education and skills (`src/content/career.ts`)
| Claim | Source |
|---|---|
| École Centrale de Lille, MSc Data Science & AI, taught in English, 2024 – Oct 2026 | CV education l.3 |
| École Centrale Casablanca, engineering degree, AI, double degree, 2021 – Oct 2026 | CV education l.4 |
| INP-HB, CPGE MPSI / MP, Yamoussoukro, 2019 – Jul 2021 | CV education l.5 |
| Every skill, and the "Notions" / "In training" levels | CV skills l.4–10 (Spark: used with PySpark and Spark SQL on Databricks, confirmed by Sekou on 2026-11-24) |
| Languages | CV skills l.13 |
| Multi-agent systems, vLLM, quantization (AWQ), Elasticsearch, Qdrant, Pinecone; Terraform and GCP "in training" | CV v3 skills (2026-12-01); used in ai-portfolio multi-agent-reporting and agentic-search |

## About (`en.ts`, `fr.ts`)
| Claim | Source |
|---|---|
| Preparatory classes in Côte d'Ivoire, Centrale Casablanca, Centrale Lille, AI specialisation | CV education l.3–5 |
| Stellantis: RAG assistant for the finance team; invoice processing (OCR + LLM), 93 % of invoices fully correct (out of 500) | CV experience (Stellantis bullets); same claims as `career.ts` |
| Fraud detection on 2 M transactions for a microfinance institution; attention mechanism for spiking networks submitted to CVPR | CV experience l.3–6, l.17–20 |

## Projects (`src/content/projects.ts`)
| Project | Claims | Source |
|---|---|---|
| FraudGuard | 0.25 % fraud rate, synthetic data, public reconstruction of freelance work for a microfinance institution | README fraud-detection-platform l.7–11 |
| | Chronological split, days 30–90 / 90–105 / 105–120, 71k tx, 142 frauds; PR-AUC 0.905 / 0.644 / 0.426; ROC-AUC 0.994 | l.57–64, l.195 |
| | Block threshold P 0.92 / R 0.89; latency p50 28 ms, p95 32 ms | l.70, l.109 |
| | Drift: PSI 1.09, PR-AUC 0.905 → 0.721 | l.123, l.127 |
| | Agent: number-tracing guardrail (3.9× vs 2.8×), policy rules, 15 alerts, 13 decided, 0.85, 7/8, 2 stealth | l.148–154, l.174–179 |
| | Label leakage `FRAUD-xxxx`; online = offline test | l.189–199 |
| | Stealth fraud recall 20 %; limitations | l.78–81, l.251–260 |
| Atelier Nord assistant | Fictional 400-employee manufacturer, citations, refusal | README enterprise-rag-assistant l.3–6 |
| | Retrieval, guardrails, 66-question gold set | l.13–16 |
| | 0.983 (57/58), 1.000 / 0.929, citations 1.000, 0 %, 8/8, faithfulness 0.948 | l.48–53 |
| | Failures p06, p14 | l.58–61 |
| | BM25 0.91 → 0.36; embeddings 0.57 → 0.93; RRF 0.93 → 0.71; reranker +0.012 MRR, 10× latency; gate rejected 15 % | l.74–78, l.90–104 |
| | Prompt Guard 4/6, 6/6 optimistic; 10 documents, 52 chunks; judge spot-checked | l.82–86, l.153–156 |
| Text-to-motion | 6,018 motions; Kaggle challenge (Université de Lille, Centrale Lille, IMT Nord Europe); team of three Recall@1; 0.898 / 0.867 / 0.847; weighted Recall@1–10 | README text-to-motion-retrieval l.3–12 (team size confirmed by Sekou on 2026-11-24) |
| | Leak: R@1 0.933, 640/640 | l.17–19 |
| | Held-out 10 %, 601 motions, 1,803 descriptions; R@1 0.571 / 32, random 0.031; 0.119 / 601, median rank 10; plateau at epoch 20 | l.21–36 |
| | Model (dual encoder, 4-layer Transformer, 256-d, InfoNCE); 20 ms latency | l.54, l.58–68 |
| | Gallery R@1 0.12, next steps | l.98–99 |
| Sales forecasting | 28 days, 30,490 series, 3 states, 10 stores, 3,049 products; evaluation period never used for choices | README sales-forecasting l.3–6 |
| | WRMSSE 0.555 / 0.561 / 0.774 / 0.847 / winner 0.520 (5,558 teams); benchmarks reproduced (0.847, 1.752) | l.10–20 |
| | Features ≥ 28 days old; LightGBM Tweedie; TiDE (Das et al., TMLR 2023); blend weight on validation | l.26–42 |
| | RMSSE 0.2–0.4 vs 0.9–1.0; deep learning did not beat boosting; gap to winner | l.53–59 |
| LLM fine-tuning | CORD v2, 800 / 100 / 100; same prompt | README llm-finetuning l.3–7 |
| | F1 0.543 → 0.870; 0 % → 45 %; 99 %; 1.97 s → 0.45 s; 18.5 M = 1.2 % | l.10–19 |
| | LoRA r16, answer-only loss, epoch on validation, merged adapter, worker thread + lock | README "What was done" section |
| | Not comparable with Donut; sub-items recall 0.19; GPU crash, epoch-1 F1 0.833 not used for choices | l.48–55 |
| Product categorisation | 100 leaves, 184-node taxonomy; notebook → package | README hierarchical-product-nlp l.3–8 |
| | 0.869 / 0.839 / 0.932 / 82 % / 94.6 %; notebook 0.842; XLM-R 0.849 | l.12–17 |
| | Character n-grams; validation-based selection; 97.6 % / 96.5 %; 95 % routing | l.24–35 |
| | Leakage 131 products, 0.8693 vs 0.8691; GPU memory bug 33 vs 15 min | l.36–37, l.65–67 |
| | Private dataset, model on request | l.79–86 |
| Ranking bandits | Problem, cascade model, 100 items, top-5 | README ranking-bandits l.3–18 |
| | 20,000 users, 10 seeds; Thompson 718, 0.656, 99 %; random 0.216; KL-UCB 3.5×; ε-greedy +50 % | l.20–42 |
| | Negative result on discounting | l.44–47 |
| | API: replayed ids rejected, posterior checkpointed | l.60–62 |
| Visual search | CIFAR-10 gallery 50,000 / queries 10,000; labels only to score | README visual-search l.12–14 |
| | P@10 0.338 / 0.349 / 0.676 / 0.766; 26 min; latency 0.1–0.3 ms, ~13 ms | l.18–24, l.28–35 |
| | Per-image GPU augmentation | l.44–47 |
| | 32×32 limitation; class as proxy | l.87–89 |
| Two-stage detectors | 62.5 % / 67.2 % / 71.7 %; paper 69.9 %; 1.01 s, 0.08 s | README two-stage-detectors l.7–11 |
| | Same ResNet-50; VGG-16 explains part of the margin | l.19–20 |
| | 300-image holdout; 4,952 test images; oracle mAP 1.0; departures (softmax head, RoIAlign) | l.4–5, l.33–36, l.42, l.51–57 |
| ML from scratch | 14 models with one-page explainers; 62 tests (scikit-learn tolerances, BLEU vs NLTK, tiny-dataset checks) | README ml-from-scratch (Layout, Correctness), docs/README.md (14 rows) |
| | Captioning on Flickr8k test: BLEU-4 23.1 (beam 3), 19.9 greedy, 9.6 nearest training photo, human 21.0 vs model 19.2 on the same 4 references; 6,000 training photos | docs/image_captioning.md, figures/captioning/measurements.json |
| | BPE: no unknown word vs 13.5 % for a word vocabulary of 4,096 on an unseen book; 69 % more tokens for French with an English tokenizer | docs/bpe_tokenizer.md, figures/bpe/measurements.json |
| Agents from scratch | Fictional company (Atelier Nord), five employees, no agent framework; 10 tools, 3 with human approval; 26 tests with a scripted LLM | README agents-from-scratch (intro, What each block does, Run it); src/agentkit/company.py (`@tool`, `requires_approval=True`) |
| | 15 / 15 scenarios with Qwen 3.8 27B, checked in code; injection refused; colleague balance denied, manager gets 4 days; overlapping booking not created | README Evaluation; reports/eval_qwen3.8-27b*.json |
| | Answer review: 52 vs 32 model calls (+62 %), no measured gain; first model 7 / 15, 45 € instead of 35 € | README Evaluation |
| | Card trace: scenario `book_room` (user 4, Julien Petit, manager): tools `room_availability`, `book_room` (approved), final answer verbatim | data/scenarios.json; reports/eval_qwen3.8-27b_noreview.json |
| Multi-agent reporting | Supervisor (structured output), statistics agent with 3 tools, analyst, writer, code verifier; French number formats; guards (prerequisites, 2 revisions, 10 steps); first version a LangChain prototype with globals | README multi-agent-reporting (intro, What changed from the first version); src/teamreport/graph.py, verify.py |
| | 9 / 9 verified, 8 / 9 first drafts (109 refused), 9 / 9 growth and declining products named, 0 overrides, ~6,000 tokens, ~2 min per report; limits | README Results, Limits; reports/eval.json |
| Agentic search | Planner, searcher, answerer, code critic; Elasticsearch BM25, Qdrant, Pinecone Local, RRF; JSON-schema decoding on vLLM; fallbacks when the 3B model loops | README agentic-search (intro); src/agsearch/graph.py, stores.py |
| | Retrieval on 508 questions: hybrid 0.549 / 0.679, BM25 0.531 / 0.648, dense 0.492 / 0.636; overlap 0.999 | README Results; reports/retrieval.json |
| | 1.5B FP16 2.98 GiB, 602 tok/s, 0.680; 1.5B AWQ 1.10 GiB, 1,133 tok/s, 0.545; 3B AWQ 1.95 GiB, 700 tok/s, 0.625 (1.9×, 2.7×, −13.5 points) | README Models; reports/speed_*.json, qa_*_fixed.json |
| | Rewrite 0.607 vs 0.650 hit@5; +3.5 test / +1 held-out; agent 0.670 vs fixed 0.645 held-out, interval includes zero; 3× latency; "roo bars" accepted | README The agent, Limits; reports/qa_awq-3b_*.json |
| voice-agent | 90 % of 40 spoken commands (80 runs), 92.5 % from text, qwen3.8-27b 82.5 %; voice + babble 10 dB 90 %; WER 8.1 / 7.3 %; language ID 100 % | voice-agent README Evaluation; reports/eval_*.json |
| | Latency median 1.36 s: ASR 0.72 s (0.34 s language fixed), agent 0.50 s, TTS 0.12 s; "mélapol"; notes with dates 7 / 9 spoken runs failed; qwen 5 of 7 failures announced unset dates; no delete / send without confirmation (by construction) | README Latency, What the failures say; reports/latency_*.json |
| speech-to-text | FLEURS 300 + 300 sentences; WER fr / en: tiny 37.3 / 13.2, base 25.6 / 9.8, small 13.4 / 6.7, turbo 6.0 / 4.8, turbo int8 6.2 / 4.9 (1.3 GB vs 2.4 GB), Groq 5.8 / 4.9; faster-whisper 2.2× vs transformers; CPU RTF 0.72; small → turbo −7.4 / −1.9 points | speech-to-text README Results; reports/asr_*.json, comparisons.json |
| | Noise turbo 6.1 / 11.1 / 27.3 / 122.3 % fr at 20 / 10 / 5 / 0 dB, insertions 67 % at 0 dB; LID 69 / 84 / 97 / 100 %; hotwords 52 → 88 % fr, 81 → 96 % en, ordinary speech 6.1 → 6.0 %, small 14.2 → 16.1 %; "l'âme Graf … Cudran" | README Noise, Language identification, Product names; reports/noise_*, lid_*, vocab_*.json |
| PropulsAI bullets (2026-12-02) | PR-AUC 0.87 over all fraud (0.4 % prevalence), 0.48 on fraud no rule catches; data and model governance (traceability of data and entities, access rights, reliability over time) | CV v3 (`claude-code/cv_v3/etat_cv_2026-12-01.md` §2–3); confirmed by Sekou on 2026-12-02 |
| Skills: speech-to-text (Whisper), voice agents, TTS (Piper), data governance | the two projects above; governance confirmed by Sekou | |

## In-browser demos (`src/demos/`, `public/demos/`)
| Demo | Source |
|---|---|
| BPE tokenizer (ml-from-scratch page) | Merges exported by `scripts/demos/export_bpe.py` with the portfolio's own `BPETokenizer` (read-only import; vocabulary 4,096; English: Pride and Prejudice, French: Monte-Cristo first 80 %). `src/demos/bpe.ts` is a TypeScript port of `encode`/`decode`; `node qa/bpe_test.mjs` checks it gives the Python ids exactly on 254 texts (`qa/bpe_golden.json`). |

| Image captioning (ml-from-scratch page) | `scripts/demos/export_captioning.py` loads the portfolio's trained captioner (read-only), writes the decoding step out with the model's own weights (checked equal to `decode()`, max diff 5e-6), exports encoder and decoder to ONNX with float16 weights. Check on 200 Flickr8k test photos: 196 captions identical to PyTorch, BLEU-4 21.4 both (`qa/captioning_check.json`). Browser preprocessing reproduces PIL's bilinear resize bit for bit; `qa/caption_browser_test.mjs` checks that Chromium writes the Python captions for the 4 samples. |
| Sample photos | Wikimedia Commons, CC0 (Unsplash): "Surfer under a wave" (Jeremy Bishop), "Man rock climbing" (Mars Williams), "Football players on field" (Nathan Shively), "Children enjoying the beach" (Daria Nepriakhina); re-encoded at 640 px without metadata. |

## Figures (`public/figures/`)
Each figure is a file from `ai-portfolio/<project>/reports/figures/` (ml-from-scratch: `figures/`), converted to WebP/PNG without editing (the captioning examples are only trimmed of their white margin).
Alt texts describe what the README says the figure shows.
