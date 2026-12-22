<!-- Generated from datasets.json by scripts/build.mjs. Edit datasets.json (and scripts/readme.tmpl.md for prose), then run: node scripts/build.mjs (also regenerates analysis/ and assets/) -->
# Awesome Turkish Datasets

[![Datasets](https://img.shields.io/badge/datasets-440-555)](https://awesome-turkish-datasets.ilyntlabs.com/) [![Catalog license](https://img.shields.io/badge/catalog_license-CC_BY_4.0-555)](LICENSE)

A curated, verified catalog of datasets for Turkish across language, speech, vision, and multimodal AI: text corpora, LLM instruction and benchmark sets, speech recordings, OCR and vision-language data.

**[Search and filter the catalog →](https://awesome-turkish-datasets.ilyntlabs.com/)** Every dataset also has its own page with its source, license, access conditions, creation origin, lineage, paper link, and last verification date.

Turkish datasets are scattered across dataset cards, university pages, shared-task archives and catalog records, and lists of them tend to repeat figures long after those figures stop being true. Every entry here was checked against the dataset itself rather than against another list: the data was located and opened, its Turkish content read, and the license taken from wherever the data is actually distributed. Anything that could not be confirmed was left out rather than filled in with a plausible value.

Paid, gated and registration-gated datasets are listed alongside open ones, with their conditions stated. What is left out: releases whose Turkish portion cannot be separated from the other languages, resources that turn out to be a model, a tool or a paper rather than data, and datasets with no obtainable copy anywhere. [METHODOLOGY.md](METHODOLOGY.md) has the full rules.

**440 datasets** — 307 text/NLP · 61 speech · 72 vision/multimodal

377 entries are openly downloadable (132 under permissive licenses; 158 have unconfirmed or conflicting licenses left blank). [Catalog analysis and charts →](analysis/README.md) · [Interactive stats →](https://awesome-turkish-datasets.ilyntlabs.com/stats/)

Last reviewed December 2026 · [searchable version](https://awesome-turkish-datasets.ilyntlabs.com/) with filters by category, origin, task, license and access · [changelog](CHANGELOG.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/catalog-growth-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/catalog-growth.svg">
  <img alt="Catalog growth by release year and modality" src="assets/catalog-growth.svg">
</picture>

## Contents

- [Text, NLP & LLM](#text-nlp--llm) (307)
  - [Language Modeling](#language-modeling) (38)
  - [Instruction Tuning, Preference Optimization & Code](#instruction-tuning-preference-optimization--code) (43)
  - [Reasoning & Question Answering](#reasoning--question-answering) (26)
  - [Benchmarking & LLM Safety](#benchmarking--llm-safety) (31)
  - [Machine Translation & Summarization](#machine-translation--summarization) (35)
  - [Sentiment Analysis](#sentiment-analysis) (18)
  - [Offensive Language & Hate Speech](#offensive-language--hate-speech) (7)
  - [Text & News Classification](#text--news-classification) (18)
  - [Named Entity Recognition, Intent & Slot Filling](#named-entity-recognition-intent--slot-filling) (19)
  - [Morphology, Syntax & Text Processing](#morphology-syntax--text-processing) (19)
  - [Inference, Similarity & Information Retrieval](#inference-similarity--information-retrieval) (12)
  - [Corpus Linguistics & Language Identification](#corpus-linguistics--language-identification) (17)
  - [Lexical Resources](#lexical-resources) (24)
- [Speech & Audio](#speech--audio) (61)
  - [Automatic Speech Recognition & Text-to-Speech](#automatic-speech-recognition--text-to-speech) (27)
  - [Language Identification, Keyword Spotting & Emotion](#language-identification-keyword-spotting--emotion) (10)
  - [Voice Activity Detection & Speaker Verification](#voice-activity-detection--speaker-verification) (6)
  - [Audio Captioning](#audio-captioning) (3)
  - [Spoken Language Understanding & Translation](#spoken-language-understanding--translation) (9)
  - [Pronunciation & Audio Lexicons](#pronunciation--audio-lexicons) (6)
- [Vision, OCR & Multimodal](#vision-ocr--multimodal) (72)
  - [Image Captioning](#image-captioning) (16)
  - [Visual Question Answering & Document Retrieval](#visual-question-answering--document-retrieval) (9)
  - [Multimodal Instruction Tuning & Preference Optimization](#multimodal-instruction-tuning--preference-optimization) (5)
  - [Multimodal Benchmarking](#multimodal-benchmarking) (12)
  - [OCR & Handwriting Recognition](#ocr--handwriting-recognition) (19)
  - [Object Detection & Sign Language Recognition](#object-detection--sign-language-recognition) (11)

Within each section, entries are grouped by primary task and sorted newest first. Each entry reads **name** — description, then `release date · scale · size · task · license · access`. A fact that is missing could not be verified. [How to read an entry](#how-to-read-an-entry) explains the rest.

## Text, NLP & LLM

### Language Modeling

- **[Morfagen TBMM Tutanak](https://huggingface.co/datasets/morfagen/Morfagen_TBMM_Tutanak)** — Markdown Turkish parliamentary transcripts from TBMM PDF archives  
  2026-11-18 · 34,427 entries (9,628 documents); 1,397,149 pages · 4.26 GB · Language Modeling · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/morfagen/Morfagen_TBMM_Tutanak/tree/main)
- **[Fine-News](https://huggingface.co/datasets/ksolovev/fine-news)** — Deduplicated multilingual Common Crawl News corpus with sampling weights  
  2026-03-21 · 23,184,136 Turkish news documents (635,068,343 total across 117 capture months, 2016–2026) · 1.03 TB (all languages) · Language Modeling; Corpus Linguistics · Open · [Files](https://huggingface.co/datasets/ksolovev/fine-news/tree/main/data)
- **[GNACT](https://huggingface.co/datasets/boun-tabilab/turkish_parliamentary_data)** — Century of parliamentary transcripts, OCR-extracted text  
  2026-03-18 · 26,648 session transcripts; 1,936,297 pages · 7.2 GB · Language Modeling · CC BY-NC-SA 4.0 · Open · [Files](https://huggingface.co/datasets/boun-tabilab/turkish_parliamentary_data/tree/main)
- **[temiz-wiki](https://huggingface.co/datasets/turkish-nlp-suite/temiz-Wiki)** — Cleaned Turkish Wikipedia text dump  
  2026-01 · 360,175 Turkish rows · 863.4 MB · Language Modeling · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/temiz-Wiki/tree/main)
- **[FinePDFs-Edu (Turkish)](https://huggingface.co/datasets/HuggingFaceFW/finepdfs-edu)** — Classifier-filtered educational subset of FinePDFs  
  2025-11-11 · 185,207 Turkish rows · 4.7 GB (Turkish subset) · Language Modeling · ODC Attribution · Open · [Files](https://huggingface.co/datasets/HuggingFaceFW/finepdfs-edu/tree/main)
- **[Cosmos-Turkish-Corpus-v1.0](https://huggingface.co/datasets/ytu-ce-cosmos/Cosmos-Turkish-Corpus-v1.0)** — 15B-token Turkish continual-pretraining corpus  
  2025-11 · 9,075,453 Turkish rows · 22.8 GB · Language Modeling · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/Cosmos-Turkish-Corpus-v1.0/tree/main)
- **[FinePDFs](https://huggingface.co/datasets/HuggingFaceFW/finepdfs)** — Text extracted from PDF documents  
  2025-09 · 1,700,570 Turkish rows · 27.3 GB (Turkish subset) · Language Modeling · ODC Attribution · Open · [Files](https://huggingface.co/datasets/HuggingFaceFW/finepdfs/tree/main)
- **[BILGE-Synthetic-Math](https://huggingface.co/datasets/BILGEM-AI/BILGE-Synthetic-Math)** — Synthetic Turkish math texts generated with Cosmopedia method  
  2025-08-31 · 1,299,927 rows · 4.8 GB · Language Modeling; Reasoning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/BILGEM-AI/BILGE-Synthetic-Math/tree/main)
- **[BILGE-Wiki-Tr-Plus](https://huggingface.co/datasets/BILGEM-AI/BILGE-Wiki-Tr-Plus)** — Turkish Wikipedia with model-generated topic and quality labels  
  2025-08-26 · 618,557 rows · 1.1 GB · Language Modeling · Open · [Files](https://huggingface.co/datasets/BILGEM-AI/BILGE-Wiki-Tr-Plus/tree/main)
- **[fineweb-edu-translated (Turkish)](https://huggingface.co/datasets/Helsinki-NLP/fineweb-edu-translated)** — Machine-translated FineWeb-Edu documents (OPUS-MT, HPLT-MT)  
  2025-07-24 · 36,704,000 Turkish rows · 113.5 GB (Turkish subset) · Language Modeling · ODC Attribution · Open · [Files](https://huggingface.co/datasets/Helsinki-NLP/fineweb-edu-translated/tree/main)
- **[HPLT 3.0](https://hplt-project.org/datasets/v3.0)** — Web-crawled multilingual text corpus with quality scores  
  2025-07 · 159.5M Turkish documents; 150.0B Turkish tokens · 228.9 GB (Turkish subset) · Language Modeling · CC0 1.0 · Open · [Files](https://data.hplt-project.org/three/sorted/tur_Latn.map)
- **[FineWeb2-HQ (Turkish)](https://huggingface.co/datasets/epfml/FineWeb2-HQ)** — Top-10% quality-filtered subset of FineWeb 2  
  2025-02-17 · 8,578,808 Turkish rows · 107.3 GB (Turkish subset) · Language Modeling · ODC Attribution · Open · [Files](https://huggingface.co/datasets/epfml/FineWeb2-HQ/tree/main)
- **[FineWeb 2](https://huggingface.co/datasets/HuggingFaceFW/fineweb-2)** — Web pretraining data across 1000+ languages  
  2024-12 · 95.1M Turkish documents; 41.9B Turkish words · 134.8 GB (Turkish subset) · Language Modeling · ODC Attribution · Open · [Files](https://huggingface.co/datasets/HuggingFaceFW/fineweb-2/tree/main)
- **[OzenliDerlem](https://huggingface.co/datasets/turkish-nlp-suite/OzenliDerlem)** — Curated web articles, journals and magazines  
  2024-11 · 1,388,533 Turkish rows · 4.8 GB · Language Modeling · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/OzenliDerlem/tree/main)
- **[AkademikDerlem](https://huggingface.co/datasets/turkish-nlp-suite/AkademikDerlem)** — Academic publication text corpus  
  2024-10 · 668,109 Turkish rows · 4.0 GB · Language Modeling · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/AkademikDerlem/tree/main)
- **[HPLT2.0](https://hplt-project.org/datasets/v2.0)** — Web-crawled multilingual text corpus  
  2024-10 · 116.57M Turkish documents; 51.67B Turkish words · 426 GB (Turkish subset) · Language Modeling · CC0 1.0 · Open · [Files](https://data.hplt-project.org/two/cleaned/tur_Latn/)
- **[temiz-OSCAR](https://huggingface.co/datasets/turkish-nlp-suite/temiz-OSCAR)** — Cleaned versions of OSCAR corpora  
  2024-10 · 23,739,767 Turkish rows · 60.4 GB · Language Modeling · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/temiz-OSCAR/tree/main)
- **[mOSCAR](https://huggingface.co/datasets/oscar-corpus/mOSCAR)** — Multilingual web-crawled document corpus with image URLs  
  2024-06-05 · 4.48M Turkish documents; 12.4M image links; 2.39B tokens · 8.54 GB (Turkish subset) · Language Modeling · Open · [Files](https://huggingface.co/datasets/oscar-corpus/mOSCAR/tree/main/data/tur_Latn)
- **[ForumSohbetleri](https://huggingface.co/datasets/turkish-nlp-suite/ForumSohbetleri)** — Turkish web-forum text corpus  
  2024-05 · 2,925,975 Turkish rows · 14.2 GB · Language Modeling · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/ForumSohbetleri/tree/main)
- **[temiz-mC4](https://huggingface.co/datasets/turkish-nlp-suite/temiz-mC4)** — Cleaned Turkish split of CulturaX  
  2024-05 · 76.4M documents; 21.06B words · 178.9 GB · Language Modeling · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/temiz-mC4/tree/main)
- **[vngrs-web-corpus](https://huggingface.co/datasets/vngrs/vngrs-web-corpus)** — Cleaned Turkish OSCAR and mC4 mix  
  2024-03 · 50,336,214 Turkish rows · 84.9 GB · Language Modeling · CC BY-NC-SA 4.0 · Open · [Files](https://huggingface.co/datasets/vngrs/vngrs-web-corpus/tree/main)
- **[Wikipedia (Turkish)](https://huggingface.co/datasets/wikimedia/wikipedia)** — Parsed Wikipedia articles from the 20231101 Turkish dump  
  2023-11-20 · 534,988 Turkish rows · 552.9 MB (Turkish subset) · Language Modeling · CC BY-SA 3.0 / GFDL · Open · [Files](https://huggingface.co/datasets/wikimedia/wikipedia/tree/main)
- **[Havadis](https://huggingface.co/datasets/turkish-nlp-suite/Havadis)** — Turkish news articles from online newspapers  
  2023-11 · 744,868 Turkish rows · 2.9 GB · Language Modeling · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/Havadis/tree/main)
- **[CulturaX](https://huggingface.co/datasets/uonlp/CulturaX)** — Cleaned multilingual web corpus from mC4 and OSCAR  
  2023-09-04 · 94.21M Turkish documents; 64.29B Turkish tokens · 179.8 GB (Turkish subset) · Language Modeling · Gated · [Files](https://huggingface.co/datasets/uonlp/CulturaX/tree/main/tr)
- **[OSCAR Turkish](https://huggingface.co/datasets/oscar-corpus/OSCAR-2301)** — Multilingual web corpus filtered from CommonCrawl  
  2023-03 · 26,654,330 Turkish documents; 8,290,890,087 words · 31.0 GB (Turkish subset) · Language Modeling · Gated · [Files](https://huggingface.co/datasets/oscar-corpus/OSCAR-2301/tree/main)
- **[trnews-64](https://zenodo.org/records/5180654)** — Turkish news text from TS Timeline Corpus  
  2021-08 · 64M words · 123.4 MB · Language Modeling · CC BY 4.0 · Open
- **[trwiki-67](https://zenodo.org/records/5213891)** — Turkish Wikipedia articles from a 2021 dump  
  2021-08 · 67M words · 331.8 MB · Language Modeling · Open
- **[ParlaMint 2.1 (Turkish)](https://www.clarin.si/repository/xmlui/handle/11356/1432)** — Turkish parliamentary debate transcripts  
  2021-06 · 3,774,204 utterances (all languages) · 244.35 MB (Turkish subset) · Language Modeling · CC BY 4.0 · Open · [Files](https://www.clarin.si/repository/xmlui/bitstream/handle/11356/1432/ParlaMint-TR.tgz)
- **[Leipzig corpora](https://corpora.uni-leipzig.de/en?corpusId=tur-tr_web_2019)** — Turkish web-text sentence corpus  
  2020-11 · 1,000,000 Turkish sentences (1M sample) · 219.8 MB (1M-sentence sample) · Language Modeling · Open · [Files](https://downloads.wortschatz-leipzig.de/corpora/tur-tr_web_2019_1M.tar.gz)
- **[C4](https://huggingface.co/datasets/allenai/c4)** — Cleaned Common Crawl web corpus  
  2020-10 · 88M Turkish pages; 71B Turkish tokens · 110.1 GB (Turkish subset) · Language Modeling · ODC Attribution · Open · [Files](https://huggingface.co/datasets/allenai/c4/tree/main)
- **[CC-100 Turkish](https://data.statmt.org/cc-100/)** — Turkish monolingual web-crawled text corpus  
  2020 · 2,736M tokens · 5.7 GB (Turkish subset) · Language Modeling · Open · [Files](https://data.statmt.org/cc-100/tr.txt.xz)
- **[Turkish Parliament Transcripts Corpus](https://github.com/onurgu/turkish-parliament-texts)** — Grand National Assembly transcripts, 1920 to 2015  
  2018 · 1.3 GB · Language Modeling · Open · [Files](https://github.com/onurgu/turkish-parliament-texts/releases)
- **[CoNLL 2017 Shared Task - Automatically Annotated Raw Texts and Word Embeddings](https://lindat.mff.cuni.cz/repository/handle/11234/1-1989)** — Automatically annotated raw text and embeddings  
  2017 · 3,477M Turkish words · 29.8 GB (Turkish subset) · Language Modeling · CC BY-NC-SA 4.0 · Open · [Files](https://lindat.mff.cuni.cz/repository/server/api/core/bitstreams/779e7458-8881-4537-8f8c-54ac1ce49125/content)
- **[Boun Web Corpus](https://tulap.cmpe.bogazici.edu.tr/handle/20.500.12913/68)** — Large Turkish web and news corpus  
  2009 · 491M tokens; 423M words · 4.97 GB (compressed archive) · Language Modeling · Apache-2.0 · Open · [Normalized text](https://tulap.cmpe.bogazici.edu.tr/server/api/core/bitstreams/150f2e37-1dd3-4229-a37e-111f8a365edf/content)
- **[METU Turkish Corpus (MTC)](https://ii.metu.edu.tr/metu-corpora-research-group)** — Post-1990 written Turkish corpus across ten genres  
  2002 · ~2 million words; 10 genres · Language Modeling · Research use only · Application Required
- **[ECI Multilingual Text](https://catalog.ldc.upenn.edu/LDC94T5)** — Multilingual newspaper, dictionary and other text  
  1994 · 283K Turkish words across two subcorpora · Language Modeling · ECI/MCI Agreement · Paid
- **[Columns Corpus V2](https://tscorpus.com/corpora)** — Turkish newspaper opinion columns, gender-balanced  
  28+ million tokens; 25,915 columns · Language Modeling · Registration Required
- **[Evrim Ağacı](https://tscorpus.com/corpora)** — Turkish popular science articles from Evrim Ağacı  
  4.4+ million tokens; 7,287 articles · Language Modeling · Registration Required

### Instruction Tuning, Preference Optimization & Code

- **[Turkish Chat SFT v4](https://huggingface.co/datasets/serhatkagans/turkish-chat-sft-v4)** — Synthetic Turkish chat, instruction, and tool-calling SFT dialogues  
  2026-11-30 · 17,082 dialogues (44,749 messages across 37 categories; 763 tool-calling; 1,485 English replay) · 15.6 MB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/serhatkagans/turkish-chat-sft-v4/tree/main)
- **[LFM3-1.7B Turkish DPO Constraint-Following Dataset](https://huggingface.co/datasets/cbarkinozer/LFM3-1.7B-Turkish-DPO-Constraint-Following-Dataset)** — Turkish DPO preference pairs for format and constraint following  
  2026-11-28 · 4,012 preference pairs; 700 held-out prompts · 10.1 MB · Preference Optimization · Open · [Files](https://huggingface.co/datasets/cbarkinozer/LFM3-1.7B-Turkish-DPO-Constraint-Following-Dataset/tree/main)
- **[LFM3-1.7B Turkish SFT Dataset](https://huggingface.co/datasets/cbarkinozer/LFM3-1.7B-Turkish-SFT-Dataset)** — Bilingual English-Turkish synthetic SFT corpus for compact LLMs  
  2026-11-23 · 2,824 rows (2,624 train, 823 Turkish; 200 test) · 11.4 MB (all languages) · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/cbarkinozer/LFM3-1.7B-Turkish-SFT-Dataset/tree/main)
- **[ConvFill-TR-10k](https://huggingface.co/datasets/atasoglu/convfill-dataset-tr-10k)** — Synthetic Turkish voice-assistant filler dialogues derived from ConvFill  
  2026-11-15 · 9,992 dialogues: 9,176 train, 405 validation, 411 test · 63.0 MB · Instruction Tuning · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/atasoglu/convfill-dataset-tr-10k/tree/main)
- **[FABLE-5.2-MAX-DATABASE](https://huggingface.co/datasets/KeremTT/FABLE-5.2-MAX-DATABASE)** — English-Turkish synthetic and multi-source LLM training compilation  
  2026-11-09 · 57,413 Turkish rows (240,000 total) · 504.3 MB (all languages) · Instruction Tuning; Reasoning; Language Modeling · Open · [Files](https://huggingface.co/datasets/KeremTT/FABLE-5.2-MAX-DATABASE/tree/main)
- **[HumanEval+ TR](https://huggingface.co/datasets/DogukanUrker/HumanEvalPlus-TR)** — Machine-translated, human-reviewed Turkish HumanEval+ Python benchmark  
  2026-10-19 · 164 problems · 7.6 MB · Code Generation; Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/DogukanUrker/HumanEvalPlus-TR/tree/main)
- **[Turkish-Python-instruction](https://huggingface.co/datasets/bysismo/Turkish-Python-instruction)** — Synthetic Python coding instructions  
  2026-07 · 4,876 rows · 2.8 MB · Instruction Tuning; Code Generation · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/bysismo/Turkish-Python-instruction/tree/main)
- **[Hermes Function Calling Türkçe](https://huggingface.co/datasets/Tuguberk/turkish-hermes-function-calling)** — Machine-translated function-calling and tool-use examples  
  2026-05 · 11,567 Turkish rows · 57.1 MB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/Tuguberk/turkish-hermes-function-calling/tree/main)
- **[Syn-TurnTurk](https://huggingface.co/datasets/tugrulbayrak/Syn-TurnTurk)** — Synthetic Qwen-generated Turkish dialogues for turn-taking  
  2026-04-12 · 1,625 dialogues · 2.4 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/tugrulbayrak/Syn-TurnTurk/tree/main)
- **[BIRDTurk](https://huggingface.co/datasets/metunlp/birdturk)** — Machine-translated Turkish BIRD Text-to-SQL benchmark with databases  
  2026-02-05 · 10,962 question-SQL pairs (9,428 train, 1,534 dev); 80 databases · 34.7 GB · Code Generation; Benchmarking · Open · [Files](https://huggingface.co/datasets/metunlp/birdturk/tree/main)
- **[diyalog-dataset](https://huggingface.co/datasets/alibayram/diyalog-dataset)** — Synthetic multi-turn dialogues from QA pairs  
  2026-02 · 1,330 Turkish rows · 5.6 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/alibayram/diyalog-dataset/tree/main)
- **[Turkish-SFT-Dataset-v1.0](https://huggingface.co/datasets/AlicanKiraz0/Turkish-SFT-Dataset-v1.0)** — Synthetic instruction-following and reasoning SFT examples  
  2025-10 · 5,579 Turkish rows · 49.9 MB · Instruction Tuning · MIT · Open · [Files](https://huggingface.co/datasets/AlicanKiraz0/Turkish-SFT-Dataset-v1.0/tree/main)
- **[TURSpider](https://huggingface.co/datasets/AliBugra/TURSpider)** — Human-translated Spider Text-to-SQL dataset  
  2025-08 · 8,659 training pairs; 1,034 development pairs · 2.1 MB · Code Generation · Open · [Files](https://huggingface.co/datasets/AliBugra/TURSpider/tree/main)
- **[ThinkingData-200K-Turkish](https://huggingface.co/datasets/erythropygia/ThinkingData-200K-Turkish)** — Machine-translated reasoning and instruction examples  
  2025-02 · 208,640 Turkish rows · 983.5 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/erythropygia/ThinkingData-200K-Turkish/tree/main)
- **[Everyday Turkish Conversations](https://huggingface.co/datasets/SoAp9035/everyday-conversations-tur)** — User-assistant conversations on everyday topics  
  2024-12 · 3,000 Turkish rows · 4.2 MB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/SoAp9035/everyday-conversations-tur/tree/main)
- **[orpo-dpo-mix-TR-20k](https://huggingface.co/datasets/selimc/orpo-dpo-mix-TR-20k)** — Translated ORPO-DPO preference-pair mix  
  2024-11 · 19,889 Turkish rows · 70.9 MB · Preference Optimization · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/selimc/orpo-dpo-mix-TR-20k/tree/main)
- **[mHumanEval (Turkish)](https://github.com/mraihan-gmu/mHumanEval-Benchmark)** — Machine-translated HumanEval code benchmark, 17 programming languages  
  2024-10-25 · 2,711 Turkish rows across 17 programming languages · 9.1 MB (Turkish subset) · Code Generation; Benchmarking · Apache-2.0 · Open · [Files](https://github.com/mraihan-gmu/mHumanEval-Benchmark/tree/main/mHumanEval-%7BNL%7D/tur_Latn)
- **[alpaca-tr](https://huggingface.co/datasets/BrewInteractive/alpaca-tr)** — Localized Alpaca GPT-4 instructions via Gemini  
  2024-09 · 45,331 Turkish rows · 22.8 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/BrewInteractive/alpaca-tr/tree/main)
- **[OpenOrca-tr-1-million-sharegpt](https://huggingface.co/datasets/TFLai/OpenOrca-tr-1-million-sharegpt)** — Translated OpenOrca conversations in ShareGPT format  
  2024-08 · 1,000,000 rows · 2.0 GB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/TFLai/OpenOrca-tr-1-million-sharegpt/tree/main)
- **[InstructTurca](https://huggingface.co/datasets/turkish-nlp-suite/InstrucTurca)** — Machine-translated instructions compiled from nine English datasets  
  2024-07 · ~2.58M examples · 4.2 GB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/InstrucTurca/tree/main)
- **[LlamaTurk-Instruction-Set](https://huggingface.co/datasets/metunlp/LlamaTurk-Instruction-Set)** — Instruction-tuning set from the LlamaTurk study  
  2024-05-13 · 52,002 rows · 22.6 MB · Instruction Tuning · CC BY-NC-SA 4.0 · Open · [Files](https://huggingface.co/datasets/metunlp/LlamaTurk-Instruction-Set/tree/main)
- **[instruction-turkish](https://huggingface.co/datasets/atasoglu/instruction-turkish)** — Machine-translated HuggingFaceH4 instructions via Google Translate  
  2024-04 · 327 rows · 602.6 KB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/atasoglu/instruction-turkish/tree/main)
- **[turkish-instruction-dataset-prepared](https://huggingface.co/datasets/ardaorcun/turkish-instruction-dataset-prepared)** — Concatenation of merve and beratcmn Turkish instruction datasets  
  2024-03 · 66,019 rows · 23 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/ardaorcun/turkish-instruction-dataset-prepared/tree/main)
- **[Lima Turkish](https://huggingface.co/datasets/beratcmn/lima-tr)** — Translated LIMA prompts via Gemini  
  2024-03 · 1,330 Turkish rows · 6.0 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/beratcmn/lima-tr/tree/main)
- **[OpenHermes-2.5-Translated-TR](https://huggingface.co/datasets/NovusResearch/OpenHermes-2.5-Translated-TR)** — Translated subset of OpenHermes 2.5 conversations  
  2024-03 · 5,000 rows · 9.0 MB · Instruction Tuning · MIT · Open · [Files](https://huggingface.co/datasets/NovusResearch/OpenHermes-2.5-Translated-TR/tree/main)
- **[OrcaDPO (distilabel-intel-orca-dpo-pairs-tr)](https://huggingface.co/datasets/malhajar/distilabel-intel-orca-dpo-pairs-tr)** — Translated distilabel Intel Orca DPO pairs  
  2024-03 · 9,120 Turkish rows · 43.5 MB · Preference Optimization · MIT · Open · [Files](https://huggingface.co/datasets/malhajar/distilabel-intel-orca-dpo-pairs-tr/tree/main)
- **[OrcaDPO (orca_dpo_pairs-tr)](https://huggingface.co/datasets/malhajar/orca_dpo_pairs-tr)** — Translated HuggingFaceH4 Orca DPO pairs  
  2024-03 · 10,846 Turkish rows · 16.1 MB · Preference Optimization · MIT · Open · [Files](https://huggingface.co/datasets/malhajar/orca_dpo_pairs-tr/tree/main)
- **[openhermes_tr](https://huggingface.co/datasets/umarigan/openhermes_tr)** — Machine-translated GPT-4-generated OpenHermes conversations  
  2024-03 · 241,853 Turkish rows · 157.8 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/umarigan/openhermes_tr/tree/main)
- **[HumanEval-XL](https://github.com/floatai/HumanEval-XL)** — Execution-based Turkish code generation prompts across twelve languages  
  2024-02-15 · 960 prompts (12 programming languages) · 2.7 MB (Turkish subset) · Code Generation; Benchmarking · Open · [Files](https://github.com/floatai/HumanEval-XL/tree/main/data)
- **[aya_dataset_tur](https://huggingface.co/datasets/sayhan/aya_dataset_tur)** — Turkish rows filtered from Aya Dataset  
  2024-02 · 4,296 Turkish rows · 1.2 MB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/sayhan/aya_dataset_tur/tree/main)
- **[ucekmez/OpenOrca-tr](https://huggingface.co/datasets/ucekmez/OpenOrca-tr)** — Machine-translated OpenOrca question-answer pairs, 798K  
  2024-02 · 798,350 Turkish rows · 1.2 GB · Instruction Tuning · MIT · Open · [Files](https://huggingface.co/datasets/ucekmez/OpenOrca-tr/tree/main)
- **[distilabel-intel-orca-dpo-pairs-tr](https://huggingface.co/datasets/duxx/distilabel-intel-orca-dpo-pairs-tr)** — Translated distilabeled OrcaDPO preference pairs  
  2024-01 · 3,979 Turkish rows · 9.2 MB · Preference Optimization · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/duxx/distilabel-intel-orca-dpo-pairs-tr/tree/main)
- **[alpaca-gpt4-tr](https://huggingface.co/datasets/malhajar/alpaca-gpt4-tr)** — Translated Alpaca GPT-4 instructions  
  2024-01 · 52,002 rows · 101.1 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/malhajar/alpaca-gpt4-tr/tree/main)
- **[malhajar/OpenOrca-tr](https://huggingface.co/datasets/malhajar/OpenOrca-tr)** — Translated OpenOrca instructions  
  2024-01 · 2,352,811 Turkish rows · 4.8 GB · Instruction Tuning · MIT · Open · [Files](https://huggingface.co/datasets/malhajar/OpenOrca-tr/tree/main)
- **[instruction-turkish-poems](https://huggingface.co/datasets/beratcmn/instruction-turkish-poems)** — Turkish poems with generated instructions  
  2023-12 · 4,961 Turkish rows · 6.7 MB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/beratcmn/instruction-turkish-poems/tree/main)
- **[rephrased-instruction-turkish-poems](https://huggingface.co/datasets/beratcmn/rephrased-instruction-turkish-poems)** — Rephrased instructions for Turkish poems  
  2023-12 · 4,957 Turkish rows · 6.4 MB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/beratcmn/rephrased-instruction-turkish-poems/tree/main)
- **[No Robots Turkish](https://huggingface.co/datasets/beratcmn/no_robots_turkish)** — Translated version of HuggingFace's instruction dataset  
  2023-12 · 9,499 Turkish rows · 25.3 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/beratcmn/no_robots_turkish/tree/main)
- **[Turkish-Alpaca](https://huggingface.co/datasets/TFLai/Turkish-Alpaca)** — Turkish translation of Stanford Alpaca  
  2023-08 · 51,914 rows · 24.2 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/TFLai/Turkish-Alpaca/tree/main)
- **[databricks-dolly-15k-tr](https://huggingface.co/datasets/atasoglu/databricks-dolly-15k-tr)** — Machine-translated Databricks Dolly instructions  
  2023-05 · 15,014 Turkish rows · 14.0 MB · Instruction Tuning · CC BY-SA 3.0 · Open · [Files](https://huggingface.co/datasets/atasoglu/databricks-dolly-15k-tr/tree/main)
- **[Bactrian-X](https://huggingface.co/datasets/MBZUAI/Bactrian-X)** — Machine-translated Alpaca and Dolly instructions, 52 languages  
  2023-04 · 67,017 Turkish rows · 18.8 MB (Turkish subset) · Instruction Tuning · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/MBZUAI/Bactrian-X/tree/main)
- **[stanford-alpaca-cleaned-turkish-translated](https://huggingface.co/datasets/emre/stanford-alpaca-cleaned-turkish-translated)** — AI-translated Stanford Alpaca and GPT-4-LLM instructions  
  2023-04 · 60,563 rows · 9.9 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/emre/stanford-alpaca-cleaned-turkish-translated/tree/main)
- **[OpenAssistant Conversations](https://huggingface.co/datasets/OpenAssistant/oasst1)** — Human-annotated assistant-style conversation messages  
  2023-04 · 88,838 total; 37 Turkish messages · 41.6 MB (all languages) · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/OpenAssistant/oasst1/tree/main)
- **[merve/turkish_instructions](https://huggingface.co/datasets/merve/turkish_instructions)** — Turkish translation of Stanford Alpaca instruction pairs  
  2023 · 51,563 rows · 21.2 MB · Instruction Tuning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/merve/turkish_instructions/tree/main)

### Reasoning & Question Answering

- **[FineWeb2-HQ-QA (Turkish)](https://huggingface.co/datasets/epfml/FineWeb2-HQ-QA)** — Synthetic Turkish QA pairs grounded in FineWeb2-HQ  
  2026-10-07 · 2,796,369 Turkish rows · 11.1 GB (Turkish subset) · Question Answering; Language Modeling · ODC Attribution · Open · [Files](https://huggingface.co/datasets/epfml/FineWeb2-HQ-QA/tree/main)
- **[Tiny Aya L2 Multilingual Reasoning (Turkish)](https://huggingface.co/datasets/CohereLabs/tiny-aya-l2-thinker-multilingual-reasoning)** — Machine-translated synthetic reasoning traces from AM-DeepSeek-R1  
  2026-09-09 · 3,833 Turkish rows · 13.1 MB (Turkish subset) · Reasoning · Open · [Files](https://huggingface.co/datasets/CohereLabs/tiny-aya-l2-thinker-multilingual-reasoning/tree/main)
- **[Bilge-Turkish-CoT-50K](https://huggingface.co/datasets/bugrabilge/Bilge-Turkish-CoT-50K)** — Chain-of-thought reasoning examples, 50K samples  
  2026-05 · 50K examples · 815.2 MB · Reasoning; Question Answering · Gemma Terms of Use · Open · [Files](https://huggingface.co/datasets/bugrabilge/Bilge-Turkish-CoT-50K/tree/main)
- **[RAGTurk](https://huggingface.co/datasets/metunlp/ragturk)** — Synthetic Turkish Wikipedia RAG question-answer benchmark  
  2026-02-05 · 5,579 question-answer pairs; 2,790 articles; 24,103 chunks · 47.3 MB · Question Answering; Information Retrieval; Benchmarking · Open · [Files](https://huggingface.co/datasets/metunlp/ragturk/tree/main)
- **[Türkçe QA + Çoklu Diyalog Verisi](https://huggingface.co/datasets/sixfingerdev/turkish-qa-multi-dialog-dataset)** — Merged QA pairs and multi-turn dialogues  
  2025-12 · ~19,000 QA examples; ~2,000 dialogue sequences · 7.5 MB · Question Answering; Instruction Tuning · Open · [Files](https://huggingface.co/datasets/sixfingerdev/turkish-qa-multi-dialog-dataset/tree/main)
- **[Türkçe Genel Kültür Soruları](https://huggingface.co/datasets/nisancoskun/turkish_general_knowledge_qa)** — Synthetic question-answering pairs via Llama-4  
  2025-10 · 1,000 question-answer pairs · 460.7 KB · Question Answering · MIT · Open · [Files](https://huggingface.co/datasets/nisancoskun/turkish_general_knowledge_qa/tree/main)
- **[turkish-math-186k](https://huggingface.co/datasets/ituperceptron/turkish-math-186k)** — Machine-translated NuminaMath math problems  
  2025-05 · 185,937 Turkish rows · 130.2 MB · Reasoning · Open · [Files](https://huggingface.co/datasets/ituperceptron/turkish-math-186k/tree/main)
- **[Türkçe Tree of Thoughts (ToT) Veri Seti](https://huggingface.co/datasets/emre/ct_tree_of_thought_turkish)** — Generated Tree-of-Thoughts reasoning data from Turkish Wikipedia  
  2025-05 · 639 Turkish rows · 28.8 MB · Reasoning · Open · [Files](https://huggingface.co/datasets/emre/ct_tree_of_thought_turkish/tree/main)
- **[Medium Turkish Math Reasoning](https://huggingface.co/datasets/erayalp/medium_turkish_math_reasoning)** — Curriculum-based multi-step math reasoning  
  2025-04 · 1,085 Turkish rows · 311.0 KB · Reasoning · Open · [Files](https://huggingface.co/datasets/erayalp/medium_turkish_math_reasoning/tree/main)
- **[turkish_medical_reasoning](https://huggingface.co/datasets/ituperceptron/turkish_medical_reasoning)** — Machine-translated medical reasoning problems with DeepSeek-R1 traces  
  2025-02 · 7,208 rows · 40.8 MB · Reasoning · Open · [Files](https://huggingface.co/datasets/ituperceptron/turkish_medical_reasoning/tree/main)
- **[OpenThoughts-TR-18k](https://huggingface.co/datasets/selimc/OpenThoughts-TR-18k)** — Translated synthetic reasoning dataset subset  
  2025-02 · 17,657 Turkish rows · 202.8 MB · Reasoning · MIT · Open · [Files](https://huggingface.co/datasets/selimc/OpenThoughts-TR-18k/tree/main)
- **[dolphin-r1-turkish](https://huggingface.co/datasets/WiroAI/dolphin-r1-turkish)** — Turkish translation of Dolphin-R1 reasoning samples  
  2025-02 · 107,561 Turkish rows · 252.1 MB · Reasoning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/WiroAI/dolphin-r1-turkish/tree/main)
- **[InstructPapers-TR Dataset](https://huggingface.co/datasets/selimc/InstructPapers-TR)** — Synthetic QA pairs from DergiPark papers  
  2024-11 · 11,550 Turkish rows · 9.9 MB · Question Answering · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/selimc/InstructPapers-TR/tree/main)
- **[MedTurkQuAD](https://huggingface.co/datasets/incidelen/MedTurkQuAD)** — Medical-domain question-answering pairs, Turkish  
  2024-11 · 618 medical articles; 875 paragraphs; 8,200 QA pairs · 11.0 MB · Question Answering · Open · [Files](https://huggingface.co/datasets/incidelen/MedTurkQuAD/tree/main)
- **[turkish_exam_instructions](https://huggingface.co/datasets/bezir/turkish_exam_instructions)** — Exam questions from TR-MMLU with Gemini-generated answers  
  2024-09 · 41,377 Turkish rows · 16.1 MB · Question Answering · Open · [Files](https://huggingface.co/datasets/bezir/turkish_exam_instructions/tree/main)
- **[WikiRAG-TR](https://huggingface.co/datasets/Metin/WikiRAG-TR)** — Synthetic QA from Wikipedia introductions  
  2024-08 · 5,999 Turkish rows · 20.7 MB · Question Answering · Open · [Files](https://huggingface.co/datasets/Metin/WikiRAG-TR/tree/main)
- **[MetaMathQA-Turkish-corrected](https://huggingface.co/datasets/onur48/MetaMathQA-Turkish-corrected)** — Turkish version of MetaMathQA  
  2024-08 · 395,000 Turkish rows · 308.7 MB · Reasoning · MIT · Open · [Files](https://huggingface.co/datasets/onur48/MetaMathQA-Turkish-corrected/tree/main)
- **[gsm8k_tr](https://huggingface.co/datasets/ytu-ce-cosmos/gsm8k_tr)** — Translated GSM8K questions with GPT-4o-generated answers  
  2024-08 · 8,792 rows · 5.0 MB · Reasoning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/gsm8k_tr/tree/main)
- **[gsm8k-Translated-TR](https://huggingface.co/datasets/NovusResearch/gsm8k-Translated-TR)** — Translated GSM8K math word problems  
  2024-03 · 8,792 rows · 5.5 MB · Reasoning · MIT · Open · [Files](https://huggingface.co/datasets/NovusResearch/gsm8k-Translated-TR/tree/main)
- **[Finance](https://huggingface.co/datasets/umarigan/turkiye_finance_qa)** — Synthetic ChatGPT-generated Turkish finance question-answer pairs  
  2023-10 · 428 Turkish rows · 82.4 KB · Question Answering · Open · [Files](https://huggingface.co/datasets/umarigan/turkiye_finance_qa/tree/main)
- **[Belebele (Turkish)](https://huggingface.co/datasets/facebook/belebele)** — Multiple-choice reading comprehension, 122 language variants  
  2023-09-01 · 900 Turkish rows · 1.1 MB (Turkish subset) · Question Answering · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/facebook/belebele/tree/main)
- **[SQuAD-TR](https://huggingface.co/datasets/boun-tabi/squad_tr)** — Machine-translated SQuAD 2.0 in Turkish  
  2023-05 · 113,082 rows: 104,791 train and 8,291 validation · 9.4 MB · Question Answering · Open · [Files](https://github.com/boun-tabi/SQuAD-TR/tree/master/data)
- **[MKQA (Turkish)](https://github.com/apple/ml-mkqa)** — Open-domain QA pairs across 26 languages  
  2020 · 260,000 total; 10,000 Turkish questions · ~12.4 MB (GitHub repo) · Question Answering · CC BY-SA 3.0 · Open · [Files](https://raw.githubusercontent.com/apple-aiml-research/ml-mkqa/main/dataset/mkqa.jsonl.gz)
- **[XCOPA (Turkish)](https://github.com/cambridgeltl/xcopa)** — Multilingual causal commonsense reasoning tasks  
  2020 · 600 Turkish items: 100 validation and 500 test · 53.7 KB (Turkish subset) · Reasoning · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/cambridgeltl/xcopa)
- **[TQuAD](https://github.com/TQuad/turkish-nlp-qa-dataset)** — Turkish question-and-answer pairs  
  2019-12 · 9,200 question-answer pairs; 2,507 paragraphs · ~1.0 MB (GitHub repo) · Question Answering · Open
- **[XQuAD (Turkish)](https://github.com/google-deepmind/xquad)** — Professionally translated subset of SQuAD v1.1  
  2019 · 240 paragraphs; 1,190 Turkish question-answer pairs · ~3.2 MB (GitHub repo) · Question Answering · CC BY-SA 4.0 · Open · [Files](https://raw.githubusercontent.com/google-deepmind/xquad/master/xquad.tr.json)

### Benchmarking & LLM Safety

- **[BFCL-TR](https://huggingface.co/datasets/enescobann/bfcl-tr)** — Turkish function-calling benchmark translated from BFCL v3  
  2026-11-28 · 250 test examples across 5 AST categories · 360 KB · Benchmarking; Code Generation · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/enescobann/bfcl-tr/tree/main)
- **[Turkish–English Token Cost and Accuracy Evaluation Resource](https://zenodo.org/records/24392429)** — Long-context QA derived from XQuAD, plus tokenizer benchmark  
  2026-11-20 · 340 Turkish long-context QA items (680 TR-EN); 4,152 Turkish documents · 21.3 MB (compressed archive) · Benchmarking; Question Answering; Morphology & Text Processing · Open
- **[τ-bench-LILT](https://huggingface.co/datasets/lilt-ai/tau-bench-lilt)** — Synthetic multilingual τ³-bench extension for tool-use agents  
  2026-11-03 · 97 Turkish banking tasks · 1.5 MB (Turkish subset) · Benchmarking · Gated · [Files](https://huggingface.co/datasets/lilt-ai/tau-bench-lilt/tree/main)
- **[BabelArena](https://huggingface.co/datasets/Qwen/BabelArena)** — Translated multilingual LLM agent benchmark across 4 suites  
  2026-10-22 · 702 Turkish agent tasks across 4 benchmark families (23 languages) · 240.4 MB (Turkish subset) · Benchmarking · Open · [Files](https://huggingface.co/datasets/Qwen/BabelArena/tree/main)
- **[ISNAD](https://zenodo.org/records/23125104)** — Template-based Turkish Islamic-scholarship claim verification abstention benchmark  
  2026-10-03 · 1,986 Turkish claims; 360 Turkish-Arabic replication claims · 1.3 MB (compressed archive) · Benchmarking; Text Classification · CC BY 4.0 · Open
- **[HakemBench](https://huggingface.co/datasets/ufakai/HakemBench)** — Synthetic and derived Turkish typed-decision benchmark, AI-labeled  
  2026-10-01 · 2,346 items; 4,275 questions; 10,754 probe items · 26.3 MB · Benchmarking; Text Classification; LLM Safety · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/ufakai/HakemBench/tree/main)
- **[RUHSAT-Bench](https://zenodo.org/records/22180708)** — Template-based Turkish construction and safety law abstention benchmark  
  2026-08-30 · 473 claims across 6 Turkish regulatory documents · 12.9 MB (compressed archive) · Benchmarking; Text Classification · CC BY 4.0 · Open
- **[Guardrail-TR](https://huggingface.co/datasets/ytu-ce-cosmos/guardrail-tr)** — Translated and adapted prompt-safety classification data  
  2026-07-19 · 405,270 prompts · 106.3 MB · LLM Safety · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/guardrail-tr/tree/main)
- **[Turkish Conversation Prompt-Injection Dataset](https://huggingface.co/datasets/3nesdeniz/turkish-conversation-prompt-injection)** — Synthetic Turkish conversations for prompt-injection detection  
  2026-07-09 · 750 rows · 44.1 KB · LLM Safety · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/3nesdeniz/turkish-conversation-prompt-injection/tree/main)
- **[BLM-CausT](https://zenodo.org/records/20321027)** — Synthetic causative-alternation puzzles from Turkish treebank sentences  
  2026-05-21 · 16,000 instances · 2.4 MB (compressed archive) · Benchmarking · Open
- **[Türkçe Prompt Injection & Jailbreak Veri Seti](https://huggingface.co/datasets/OnerAYTAS/Turkish_prompt_injection_jailbreak_dataset)** — Machine-translated compilation of prompt-injection and jailbreak datasets  
  2026-05 · ~20,500 Turkish prompts · 27.3 MB · LLM Safety · Open · [Files](https://huggingface.co/datasets/OnerAYTAS/Turkish_prompt_injection_jailbreak_dataset/tree/main)
- **[Global PIQA Parallel](https://huggingface.co/datasets/mrlbenchmarks/global-piqa-parallel)** — Machine-translated, human-corrected commonsense benchmark, 131 varieties  
  2026-04-05 · 103 Turkish rows · 113.2 KB (Turkish subset) · Benchmarking; Reasoning · Open · [Files](https://huggingface.co/datasets/mrlbenchmarks/global-piqa-parallel/tree/main)
- **[XL-SafetyBench](https://huggingface.co/datasets/AIM-Intelligence/XL-SafetyBench)** — Adversarial prompts for cross-cultural LLM safety  
  2026-04 · 550 Turkish rows · 14.6 MB (all languages) · LLM Safety · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/AIM-Intelligence/XL-SafetyBench/tree/main)
- **[TurkishLegalBench](https://zenodo.org/records/20680163)** — Seven Turkish legal NLP tasks from high-court documents  
  2026-02-09 · 38,009 court documents · 252.1 MB (compressed archive) · Benchmarking · CC BY-NC-SA 4.0 · Open
- **[Turkish Idioms Corpus](https://github.com/coltekin/turkish-idioms)** — Turkish idioms with definitions, examples and entailment pairs  
  2026-02-08 · 10,969 idiom entries; 201 with benchmark sentences · 1.4 MB · Benchmarking; Inference & Semantic Similarity; Lexical Resource · CC BY 4.0 · Open · [Files](https://raw.githubusercontent.com/coltekin/turkish-idioms/main/turkish-idioms.tsv)
- **[HalluVerse-M3](https://huggingface.co/datasets/sabdalja/HalluVerse-M3)** — Human-annotated multilingual LLM hallucination benchmark for QA and summarization  
  2026-02-06 · 1,998 Turkish annotated items (999 QA, 999 summarization) · 217.9 KB (Turkish subset) · LLM Safety; Benchmarking · Open · [Files](https://huggingface.co/datasets/sabdalja/HalluVerse-M3/tree/main/FINAL_DATASET)
- **[Global PIQA Non-Parallel](https://huggingface.co/datasets/mrlbenchmarks/global-piqa-nonparallel)** — Hand-built commonsense reasoning benchmark, 100+ languages  
  2025-10 · 100 Turkish rows · 139.3 KB (Turkish subset) · Benchmarking · Open · [Files](https://huggingface.co/datasets/mrlbenchmarks/global-piqa-nonparallel/tree/main)
- **[GPQA Extended Translated to Turkish Language](https://huggingface.co/datasets/ytu-ce-cosmos/gpqa-extended_tr)** — Machine-translated GPQA extended graduate-level science questions  
  2025-10 · 546 Turkish rows · 405.6 KB · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/gpqa-extended_tr/tree/main)
- **[TokSuite Turkish](https://huggingface.co/datasets/toksuite/toksuite_turkish)** — Tokenizer-robustness multiple-choice questions with perturbations  
  2025-09-14 · 621 Turkish rows · 654.9 KB · Benchmarking · MIT · Open · [Files](https://huggingface.co/datasets/toksuite/toksuite_turkish/tree/main)
- **[RAGTruth-TR](https://huggingface.co/datasets/newmindai/RAGTruth-TR)** — Translated RAGTruth hallucination-detection benchmark  
  2025-06-18 · 17,790 rows · 17.1 MB · Benchmarking · MIT · Open · [Files](https://huggingface.co/datasets/newmindai/RAGTruth-TR/tree/main)
- **[TurBLiMP](https://github.com/ezgibasar/TurBLiMP)** — Minimal pairs for Turkish grammatical phenomena  
  2025-06-16 · 16,000 minimal pairs · ~1.1 MB (GitHub repo) · Benchmarking · CC BY 4.0 · Open · [Files](https://github.com/ezgibasar/TurBLiMP/tree/main/data)
- **[MultiBLiMP](https://huggingface.co/datasets/jumelet/multiblimp)** — Synthetic minimal pairs from Universal Dependencies and UniMorph  
  2025-04-03 · 1,742 Turkish minimal pairs (plus 99 Ottoman Turkish) · 2.81 MB (Turkish subset) · Benchmarking; Morphology & Text Processing · Open · [Files](https://huggingface.co/datasets/jumelet/multiblimp/tree/main)
- **[TUMLU-mini (Turkish)](https://huggingface.co/datasets/jafarisbarov/TUMLU-mini)** — Native school-exam questions in Turkic languages  
  2025-02-18 · 945 Turkish rows · 262.3 KB (Turkish subset) · Benchmarking · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/jafarisbarov/TUMLU-mini/tree/main)
- **[INCLUDE (Turkish)](https://huggingface.co/datasets/CohereLabs/include-base-44)** — Regional exam questions across 44 languages  
  2024-11-29 · 568 Turkish rows · 149.9 KB (Turkish subset) · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/CohereLabs/include-base-44/tree/main)
- **[m-ArenaHard (Turkish)](https://huggingface.co/datasets/CohereLabs/m-ArenaHard)** — Machine-translated Arena-Hard-Auto prompts, 23 languages  
  2024-10-23 · 500 Turkish rows · 163.4 KB (Turkish subset) · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/CohereLabs/m-ArenaHard/tree/main)
- **[Multilingual RewardBench (M-RewardBench)](https://huggingface.co/datasets/CohereLabsCommunity/multilingual-reward-bench)** — Translated RewardBench preference triples, 23 languages  
  2024-09 · 2,869 Turkish rows · 2.4 MB (Turkish subset) · Benchmarking · ODC Attribution · Open · [Files](https://huggingface.co/datasets/CohereLabsCommunity/multilingual-reward-bench/tree/main)
- **[TR-MMLU (Turkish MMLU)](https://huggingface.co/datasets/alibayram/turkish_mmlu)** — Turkish academic and professional exam questions  
  2024-08 · 279,302 rows · 52.4 MB · Benchmarking · Gated · [Files](https://huggingface.co/datasets/alibayram/turkish_mmlu/tree/main)
- **[TrGLUE](https://huggingface.co/datasets/turkish-nlp-suite/TrGLUE)** — GLUE-style Turkish benchmark; LLM-assisted labels, translated STS-B  
  2024-04 · 813,313 rows across 8 tasks · 181 MB · Benchmarking · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/TrGLUE/tree/main)
- **[truthful_qa_tr](https://huggingface.co/datasets/Atilla00/truthful_qa_tr)** — Translated TruthfulQA generation and multiple-choice sets  
  2024-03 · 817 questions in 2 formats (1,634 rows) · 525.8 KB · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/Atilla00/truthful_qa_tr/tree/main)
- **[TruthfulQA-TR](https://huggingface.co/datasets/malhajar/truthfull_qa-tr)** — Translated TruthfulQA benchmark questions  
  2024-03 · 816 Turkish questions (2 configs) · 1.64 MB · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/malhajar/truthfull_qa-tr/tree/main)
- **[Global-MMLU (Turkish)](https://huggingface.co/datasets/CohereLabs/Global-MMLU)** — Machine-translated MMLU with human post-edits, 42 languages  
  2024 · ~14.3K Turkish items · 4.2 MB (Turkish subset) · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/CohereLabs/Global-MMLU/tree/main)

### Machine Translation & Summarization

- **[TR-EN Code-Mix Meetings with Minutes](https://huggingface.co/datasets/Olcayozz/trencodemixminutes)** — Synthetic Turkish-English IT meeting transcripts with structured minutes  
  2026-11-29 · 4,100 meetings (3,160 train, 412 validation, 528 test; 3,500 main, 600 negatives) · 40.7 MB · Summarization · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/Olcayozz/trencodemixminutes/tree/main)
- **[Turkish–Pashto Parallel Corpus](https://huggingface.co/datasets/nassimjp/turkish-pashto-parallel-corpus)** — Machine-translated Turkish to Pashto parallel instruction pairs  
  2026-11-20 · 52,775 Turkish-Pashto pairs · 22.4 MB · Machine Translation · Open · [Files](https://huggingface.co/datasets/nassimjp/turkish-pashto-parallel-corpus/tree/main)
- **[LoReHLT Turkish Representative Language Pack](https://catalog.ldc.upenn.edu/LDC2026T10)** — Monolingual and parallel Turkish text with audio  
  2026-10-15 · ~422M Turkish words; ~25 hours of audio · Machine Translation; Named Entity Recognition · LDC User Agreement for Non-Members · Paid
- **[LORELEI Multiway Translated Text](https://catalog.ldc.upenn.edu/LDC2026T06)** — English text translated into 24 languages  
  2026-06 · ~100,000 English source words · Machine Translation · LDC User Agreement for Non-Members · Paid
- **[FineTranslations](https://huggingface.co/datasets/HuggingFaceFW/finetranslations)** — Machine-translated FineWeb 2 parallel text, 500+ languages  
  2026-01 · 58,171,145 Turkish rows · 436.3 GB (Turkish subset) · Machine Translation · ODC Attribution · Open · [Files](https://huggingface.co/datasets/HuggingFaceFW/finetranslations/tree/main)
- **[DocHPLT](https://huggingface.co/datasets/HPLT/DocHPLT)** — Web-crawled document-level parallel translation corpus, 50 languages  
  2025-07-09 · 11.8M English-Turkish document pairs (3.88M Turkish documents; 100.4M Turkish sentences) · 36.2 GB (Turkish subset) · Machine Translation · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/HPLT/DocHPLT/tree/main/en-tr)
- **[EA-MT (Turkish)](https://huggingface.co/datasets/sapienzanlp/ea-mt-benchmark)** — Entity-aware English-Turkish machine translation benchmark  
  2025-02-18 · 5,280 English-Turkish rows · 2.1 MB (Turkish subset) · Machine Translation; Benchmarking · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/sapienzanlp/ea-mt-benchmark/tree/main)
- **[WMT24++ (Turkish)](https://huggingface.co/datasets/google/wmt24pp)** — Human-translated and post-edited English-Turkish benchmark  
  2025-02-06 · 997 English-Turkish segments (960 valid) · 926.8 KB (Turkish subset) · Machine Translation; Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/google/wmt24pp/tree/main)
- **[KazParC](https://huggingface.co/datasets/issai/kazparc)** — Parallel Kazakh, English, Russian, Turkish translation corpus  
  2023-11-29 · 371,902 Turkish lines (4.61M tokens); ~1.79M synthetic pairs per language pair · 2.14 GB (Turkish subset) · Machine Translation · Gated · [Files](https://huggingface.co/datasets/issai/kazparc/tree/main)
- **[Parallel Corpora & Domains (bilingual and multilingual)](https://catalog.elra.info/en-us/repository/browse/ELRA-W0336/)** — Bilingual segments across specialized domains  
  2023-10 · 10M segments; 90M tokens (all languages) · Machine Translation · ELRA VAR · Paid
- **[Wikipedia Turkish Summarization](https://huggingface.co/datasets/musabg/wikipedia-tr-summarization)** — Turkish Wikipedia articles paired with GPT-3.5 generated summaries  
  2023-06-06 · 125,379 article-summary pairs (119,110 train, 6,269 validation) · 216.0 MB · Summarization · Open · [Files](https://huggingface.co/datasets/musabg/wikipedia-tr-summarization/tree/main)
- **[SEAHORSE](https://github.com/google-research-datasets/seahorse)** — Multilingual human-rated summarization evaluation across six quality dimensions  
  2023-05-22 · 13,025 Turkish rated summaries (8,984 train, 1,236 validation, 2,805 test; 88,278 non-duplicate total across 6 languages) · 7.7 MB (compressed archive) · Summarization; Benchmarking · CC BY 4.0 · Open · [Files](https://storage.googleapis.com/seahorse-public/seahorse_data.zip)
- **[Corona-mini](https://huggingface.co/datasets/turkish-nlp-suite/Corona-mini)** — Social-media posts for summarization  
  2023-05 · 175 Turkish rows · 195.8 KB · Summarization · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/Corona-mini/tree/main)
- **[MADAR-Turk](https://nyuad.nyu.edu/en/research/faculty-labs-and-projects/computational-approaches-to-modeling-language-lab/resources.html)** — Human Turkish translation of MADAR Damascus sentences  
  2023 · 2,000 Turkish-translated sentences · Machine Translation · CC BY-SA 4.0 · Registration Required · [Files](https://docs.google.com/forms/d/1Vje0ZJk2p6JxT2X3m4780c8PuALsjASnCX9T0ZT4fg8/viewform)
- **[FLORES-200](https://github.com/facebookresearch/flores)** — Professionally translated multilingual machine translation evaluation benchmark  
  2022-07-13 · 2,009 Turkish sentences (997 dev, 1,012 devtest) · 289.9 KB (Turkish subset) · Machine Translation; Benchmarking · CC BY-SA 4.0 · Open · [Files](https://dl.fbaipublicfiles.com/nllb/flores200_dataset.tar.gz)
- **[TR-News](https://huggingface.co/datasets/batubayk/TR-News)** — News articles with abstracts for summarization  
  2021-08-01 · 307,562 articles · 759.6 MB · Summarization · Open · [Files](https://huggingface.co/datasets/batubayk/TR-News/tree/main)
- **[XL-Sum (Turkish)](https://huggingface.co/datasets/csebuetnlp/xlsum)** — Multilingual BBC article-summary pairs  
  2021-06-29 · 33,970 Turkish rows · 31.5 MB (Turkish subset) · Summarization · CC BY-NC-SA 4.0 · Open · [Files](https://huggingface.co/datasets/csebuetnlp/xlsum/tree/main)
- **[Gender-Bias-in-TR-to-EN-MT-Models](https://github.com/NurIren/Gender-Bias-in-TR-to-EN-MT-Models)** — Template-based Turkish sentences with machine translations  
  2021-04 · 8,517 sentences (1,617 occupations; 96 adjectives; 120 gendered pairs) · 3.2 MB · Machine Translation · Open
- **[CCMatrix](https://opus.nlpl.eu/datasets/CCMatrix)** — Web-mined multilingual parallel sentence pairs  
  2020-11 · 47,045,956 Turkish-English sentence pairs · 3.10 GB · Machine Translation · Open · [Files](https://object.pouta.csc.fi/OPUS-CCMatrix/v1/moses/en-tr.txt.zip)
- **[ELRC-3057-wikipedia_health](https://opus.nlpl.eu/datasets/ELRC-3057-wikipedia_health)** — English-Turkish parallel COVID-19 health sentences from Wikipedia  
  2020-05-02 · 2,368 aligned pairs (largest listed Turkish pair) · 245.8 KB · Machine Translation · CC BY-SA 3.0 · Open · [Files](https://object.pouta.csc.fi/OPUS-ELRC-3057-wikipedia_health/v1/moses/en-tr.txt.zip)
- **[MLSUM (Turkish)](https://github.com/ThomasScialom/MLSUM)** — Multilingual text summarization corpus  
  2020 · 273,617 Turkish article-summary pairs · 942.3 MB (Turkish subset) · Summarization · Non-commercial research use · Open
- **[WikiLingua (Turkish)](https://github.com/esdurmus/Wikilingua)** — Abstractive summaries extracted from WikiHow  
  2020 · ~770K total; 4,503 Turkish pairs · 6.0 MB (Turkish subset) · Summarization · CC BY-NC-SA 3.0 · Open · [Files](https://huggingface.co/datasets/esdurmus/wiki_lingua/tree/main/turkish)
- **[CCAligned](https://opus.nlpl.eu/datasets/CCAligned)** — Aligned English-Turkish parallel web-document corpus  
  2020 · 13,650,311 aligned pairs (largest listed Turkish pair) · 1.13 GB · Machine Translation · Open · [Files](https://object.pouta.csc.fi/OPUS-CCAligned/v1/moses/en-tr.txt.zip)
- **[WikiMatrix](https://opus.nlpl.eu/datasets/WikiMatrix)** — Mined parallel sentences from Wikipedia  
  2019-07 · 477,736 Turkish-English sentence pairs · 53.0 MB · Machine Translation · CC BY-SA 4.0 · Open · [Files](https://object.pouta.csc.fi/OPUS-WikiMatrix/v1/moses/en-tr.txt.zip)
- **[kde4](https://github.com/maidis/turkish-parallel-corpora/tree/master/kde4)** — English-Turkish pairs from KDE4 localization files  
  2018-11 · 23,219 sentence pairs · 6.9 MB · Machine Translation · Open
- **[kde5](https://github.com/maidis/turkish-parallel-corpora/tree/master/kde5)** — English-Turkish pairs from KDE5 localization files  
  2018-11 · 131,656 sentence pairs · 43.6 MB · Machine Translation · Open
- **[lonweb](https://github.com/maidis/turkish-parallel-corpora/tree/master/lonweb)** — English-Turkish texts collected from lonweb.org  
  2018-11 · 467 sentence pairs · 172 KB · Machine Translation · Open
- **[Bianet](https://opus.nlpl.eu/datasets/Bianet)** — Turkish-Kurdish-English parallel news corpus  
  2018 · 34,770 Turkish-English sentence pairs · 3.54 MB · Machine Translation · CC BY-SA 4.0 · Open · [Files](https://object.pouta.csc.fi/OPUS-Bianet/v1/moses/en-tr.txt.zip)
- **[OpenSubtitles](https://opus.nlpl.eu/datasets/OpenSubtitles)** — Aligned movie and TV subtitle translations  
  2016 · 73,487,258 Turkish-English sentence pairs · 1.82 GB · Machine Translation · Open · [Files](https://object.pouta.csc.fi/OPUS-OpenSubtitles/v2024/moses/en-tr.txt.zip)
- **[WMT16 EN-TR](https://huggingface.co/datasets/wmt/wmt16)** — English-Turkish parallel news sentence pairs  
  2016 · 209,757 Turkish-English sentence pairs · 37.4 MB (Turkish subset) · Machine Translation · Open · [Files](https://huggingface.co/datasets/wmt/wmt16/tree/main/tr-en)
- **[GlobalVoices](https://opus.nlpl.eu/datasets/GlobalVoices)** — Multilingual parallel news stories from Global Voices  
  2015 · 7,838 aligned pairs (largest listed Turkish pair) · 720.3 KB · Machine Translation · Open · [Files](https://object.pouta.csc.fi/OPUS-GlobalVoices/v2018q4/moses/en-tr.txt.zip)
- **[EUbookshop](https://opus.nlpl.eu/datasets/EUbookshop)** — Multilingual parallel documents from the EU Bookshop  
  2014-05 · 23,706 aligned pairs (largest listed Turkish pair) · 2.12 MB · Machine Translation · Open · [Files](https://object.pouta.csc.fi/OPUS-EUbookshop/v2/moses/en-tr.txt.zip)
- **[Tatoeba Turkish Sentences](https://tatoeba.org/en/downloads)** — Community-contributed multilingual translated sentences  
  2006 · 749,030 sentences · 8.6 MB · Machine Translation · CC BY 2.0 FR · Open · [Files](https://downloads.tatoeba.org/exports/per_language/tur/tur_sentences.tsv.bz2)
- **[SETIMES v2 (Turkish-English)](https://opus.nlpl.eu/datasets/SETIMES)** — Parallel Balkan news articles from SETIMES  
  207,678 aligned Turkish-English sentence pairs · 22.0 MB · Machine Translation · CC BY-SA 3.0 · Open · [Files](https://object.pouta.csc.fi/OPUS-SETIMES/v2/moses/en-tr.txt.zip)
- **[Ubuntu](https://opus.nlpl.eu/datasets/Ubuntu)** — Ubuntu software localization translation strings  
  7,301 sentence pairs; 56.7K words (Moses en-tr) · 192.8 KB · Machine Translation · Open · [Files](https://object.pouta.csc.fi/OPUS-Ubuntu/v14.10/moses/en-tr.txt.zip)

### Sentiment Analysis

- **[Turkish Sentiment Synthetic 1M v2](https://huggingface.co/datasets/GoktugD/turkish-sentiment-1m)** — Template-based synthetic Turkish three-class sentiment sentences  
  2026-08-11 · 1M sentences · 77.8 MB · Sentiment Analysis · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/GoktugD/turkish-sentiment-1m/tree/main)
- **[ABSA-TR](https://huggingface.co/datasets/ytu-ce-cosmos/absa-tr)** — Review sentences with LLM-annotated aspect sentiment  
  2026-06-13 · 16,031 sentences · 5.2 MB · Sentiment Analysis · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/absa-tr/tree/main)
- **[KAP Turkish Financial Sentiment Dataset](https://huggingface.co/datasets/furkanyllmz/kap-turkish-financial-sentiment)** — KAP financial disclosures with GPT-4 sentiment labels  
  2025-12-03 · 3,839 disclosures · 13.4 MB · Sentiment Analysis · Open · [Files](https://huggingface.co/datasets/furkanyllmz/kap-turkish-financial-sentiment/tree/main)
- **[THY-SA](https://huggingface.co/datasets/trmteb/thy_sa)** — Turkish Airlines tweets with sentiment labels  
  2025-05 · 23,300 Turkish rows · 2.8 MB · Sentiment Analysis · Open · [Files](https://huggingface.co/datasets/trmteb/thy_sa/tree/main)
- **[M-ABSA (Turkish)](https://huggingface.co/datasets/Multilingual-NLP/M-ABSA)** — Machine-translated aspect-sentiment triplets with human review  
  2025-02-13 · 14,776 Turkish rows · 2.6 MB (Turkish subset) · Sentiment Analysis · Open · [Files](https://huggingface.co/datasets/Multilingual-NLP/M-ABSA/tree/main)
- **[BuyukSinema](https://huggingface.co/datasets/turkish-nlp-suite/BuyukSinema)** — Merge of BeyazPerde and Sinefil movie review datasets  
  2024-07 · 87,328 Turkish rows · 34.9 MB · Sentiment Analysis · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/BuyukSinema/tree/main)
- **[SentiTurca](https://huggingface.co/datasets/turkish-nlp-suite/SentiTurca)** — Sentiment benchmark built from MusteriYorumlari, BuyukSinema, TurkishHateMap  
  2024-05 · 234,345 labeled rows · 70.4 MB · Sentiment Analysis; Offensive Language & Hate Speech · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/SentiTurca/tree/main)
- **[MusteriYorumlari](https://huggingface.co/datasets/turkish-nlp-suite/MusteriYorumlari)** — 103K e-commerce reviews from Hepsiburada, Trendyol  
  2024-02 · 103,920 Turkish rows · 12.8 MB · Sentiment Analysis · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/MusteriYorumlari/tree/main)
- **[sinefil-movie-revs](https://huggingface.co/datasets/turkish-nlp-suite/sinefil-movie-reviews)** — Audience movie reviews for sentiment analysis  
  2023-12 · 42,914 Turkish rows · 15.8 MB · Sentiment Analysis · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/sinefil-movie-reviews/tree/main)
- **[BeyazPerde All Movie Reviews](https://huggingface.co/datasets/turkish-nlp-suite/beyazperde-all-movie-reviews)** — Movie reviews for sentiment classification  
  2023-09 · 44,549 Turkish rows · 22.9 MB · Sentiment Analysis · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/beyazperde-all-movie-reviews/tree/main)
- **[Vitamins and Supplements Customer Reviews Dataset](https://huggingface.co/datasets/turkish-nlp-suite/vitamins-supplements-reviews)** — E-commerce customer reviews for sentiment  
  2023-09 · 238,590 Turkish rows · 43.6 MB · Sentiment Analysis · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/vitamins-supplements-reviews/tree/main)
- **[BeyazPerde Top 300 Movie Reviews](https://huggingface.co/datasets/turkish-nlp-suite/beyazperde-top-300-movie-reviews)** — Audience reviews of the top 300 movies  
  2023-05 · 4,380 Turkish rows · 2.0 MB · Sentiment Analysis · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/beyazperde-top-300-movie-reviews/tree/main)
- **[TRSAv1](https://huggingface.co/datasets/maydogan/Turkish_SentimentAnalysis_TRSAv1)** — Balanced positive, negative and neutral sentiment samples  
  2022 · 150,000 reviews: 50K positive, 50K negative, 50K neutral · 16.1 MB · Sentiment Analysis · Open · [Files](https://huggingface.co/datasets/maydogan/Turkish_SentimentAnalysis_TRSAv1/tree/main)
- **[IronyTR](https://github.com/teghub/IronyTR)** — Irony texts extended from Turkish Irony Dataset  
  2021 · 600 texts (300 ironic, 300 non-ironic) · ~561 KB (GitHub repo) · Sentiment Analysis · Open · [Files](https://github.com/teghub/IronyTR/tree/master/IronyTR%20Dataset)
- **[Turkish Irony Dataset](https://github.com/teghub/Turkish-Irony-Dataset)** — Irony detection in Turkish social media  
  2020 · 220 sentences (110 ironic) · 10.1 KB · Sentiment Analysis · Open · [Files](https://raw.githubusercontent.com/teghub/Turkish-Irony-Dataset/master/siu-data.zip)
- **[A sentiment analysis data set (from Başkent Uni.)](https://baskent.edu.tr/~msert/research/datasets/SentimentDatasetTR.html)** — Turkish Twitter sentiment classification corpus  
  2017 · Sentiment Analysis · Application Required
- **[SemEval-2016 Task 5 ABSA](https://alt.qcri.org/semeval2016/task5/)** — Turkish restaurant reviews and telecom tweets  
  2016 · 300 Turkish restaurant reviews; 3,000 Turkish telecom tweets · Sentiment Analysis · Academic non-commercial (META-SHARE NC-NoReD) · Registration Required · [Files](https://alt.qcri.org/semeval2016/task5/index.php?id=data-and-tools)
- **[A sentiment analysis data set (from Eindhoven)](https://www.win.tue.nl/~mpechen/projects/smm/#Datasets)** — Turkish movie and product reviews  
  2013 · 10,662 movie reviews; 5,600 product reviews · 1.5 MB · Sentiment Analysis · Open

### Offensive Language & Hate Speech

- **[ToxiREX](https://github.com/cltl/toxirex)** — Reddit threads with LLM and human toxicity annotations  
  2026-04-15 · 5,552 Turkish Reddit comments (5,102 LLM-annotated train; 450 human-annotated test / 1,350 annotations) · 332.9 MB (all languages) · Offensive Language & Hate Speech · Open · [Files](https://github.com/cltl/toxirex/tree/main)
- **[TurkishHateMap (Hate Map of Türkiye)](https://huggingface.co/datasets/turkish-nlp-suite/TurkishHateMap)** — Hate speech across misogyny, politics, ethnicity  
  2024-05 · 52,175 Turkish rows · 27.1 MB · Offensive Language & Hate Speech · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/TurkishHateMap/tree/main)
- **[A Twitter offensive language data set with context](https://github.com/boun-tabi/CovidOffensiveLanguageUltimateDatasets)** — Tweet-reply ID pairs labeled for offensive language  
  2023 · 28,808 tweet-reply pairs · 4.1 MB · Offensive Language & Hate Speech · Open · [Files](https://github.com/boun-tabi/CovidOffensiveLanguageUltimateDatasets/tree/main/FinalPaperDatasets)
- **[Turkish Offensive Language Detection Dataset](https://huggingface.co/datasets/Toygar/turkish-offensive-language-detection)** — OffensEval 2020 merged with additional offensive tweets  
  2022-07 · 53,005 labeled tweets · 7.2 MB · Offensive Language & Hate Speech · Open · [Files](https://huggingface.co/datasets/Toygar/turkish-offensive-language-detection/tree/main)
- **[Large-Scale Hate Speech Datasets](https://github.com/avaapm/hatespeech)** — Cross-domain Turkish-English hate-speech detection data  
  2022 · 100,000 Turkish tweets (v1); 60,310 (v2) · 16.4 MB (all languages) · Offensive Language & Hate Speech · CC BY-NC-SA 4.0 · Open
- **[OffensEval-TR 2020](https://huggingface.co/datasets/coltekin/offenseval2020_tr)** — Turkish tweets labeled offensive or not  
  2020 · 35,284 Turkish tweets · 2.0 MB (compressed archive) · Offensive Language & Hate Speech · CC BY 2.0 · Open · [Files](https://coltekin.github.io/offensive-turkish/offenseval2020-turkish.zip)
- **[Turkish Bad Word Blacklist](https://github.com/ooguz/turkce-kufur-karaliste)** — List of blacklisted Turkish words  
  2017-12 · 698 blacklisted words and phrases · ~14 KB (GitHub repo) · Offensive Language & Hate Speech · CC BY-SA 4.0 · Open · [Files](https://raw.githubusercontent.com/ooguz/turkce-kufur-karaliste/master/karaliste.txt)

### Text & News Classification

- **[TurkPhish v2](https://huggingface.co/datasets/OsmanCan/turkphish-v2)** — Synthetic Turkish phishing and legitimate e-mails, leakage-audited  
  2026-11-18 · 2,653 e-mails · 2.2 MB · Text Classification · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/OsmanCan/turkphish-v2/tree/main)
- **[NotClaim](https://huggingface.co/datasets/patronus-studio/NotClaim)** — Synthetic multilingual decision-steering claim over-defense benchmark  
  2026-11-09 · 178 Turkish texts (2,686 total across 15 languages) · 1.06 MB (all languages) · Text Classification; LLM Safety; Benchmarking · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/patronus-studio/NotClaim/tree/main)
- **[A Hierarchically Classified Dataset on Events Held at Public Museums Affiliated with the Ministry of Culture and Tourism in Turkey (2018-2026)](https://zenodo.org/records/23729546)** — Hierarchically classified Ministry of Culture public museum announcements  
  2026-10-28 · 2,327 announcements (9 main types; 29 themes) · 1.95 MB · Text Classification · CC BY 4.0 · Open
- **[ForInvest Turkish Financial News Importance](https://huggingface.co/datasets/ForInvestorg/turkish-financial-news-importance)** — Turkish financial news rated for economic importance  
  2026-10-15 · 200 news items (1-10 importance scale; 4 classes) · 526 KB · News Classification · CDLA-Permissive-2.0 · Open · [Files](https://huggingface.co/datasets/ForInvestorg/turkish-financial-news-importance/tree/main)
- **[Türkçe BSEBY Veri Sınıfı Benchmark'ı](https://huggingface.co/datasets/halilneed/turkish-bseby-classification-benchmark)** — Synthetic multi-label Turkish banking data-secrecy classification benchmark  
  2026-10-02 · 949 gold texts across 5 classes (952 annotated) · 609 KB · Text Classification; Benchmarking · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/halilneed/turkish-bseby-classification-benchmark/tree/main)
- **[Türkçe KVKK Kategori Sınıflandırma Benchmark'ı](https://huggingface.co/datasets/halilneed/turkish-kvkk-classification-benchmark)** — Synthetic multi-label Turkish KVKK personal-data category benchmark  
  2026-09-30 · 1,304 gold texts across 24 categories (1,445 annotated) · 646 KB · Text Classification; Benchmarking · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/halilneed/turkish-kvkk-classification-benchmark/tree/main)
- **[JQL Multilingual Educational Quality Annotations](https://huggingface.co/datasets/JQL-AI/JQL-Human-Edu-Annotations)** — Machine-translated FineWeb-Edu web documents with educational ratings  
  2025-05-06 · 511 Turkish documents (0-5 educational quality scale) · 2.35 MB (Turkish subset) · Text Classification; Benchmarking · ODC Attribution · Open · [Files](https://huggingface.co/datasets/JQL-AI/JQL-Human-Edu-Annotations/tree/main)
- **[Neural News Benchmark](https://huggingface.co/datasets/tum-nlp/neural-news-benchmark)** — Human and LLM-generated news authorship detection across four languages  
  2024-07-16 · 27,200 total articles equally stratified across 4 languages (9,600 train, 3,200 validation, 14,400 test) · 185.1 MB (all languages) · News Classification; Benchmarking · Open · [Files](https://huggingface.co/datasets/tum-nlp/neural-news-benchmark/tree/main)
- **[TrCOLA](https://huggingface.co/datasets/turkish-nlp-suite/TrCOLA)** — Turkish linguistic acceptability, LLM-generated variants, 9.9K  
  2024-05 · 9,916 Turkish rows · 2.8 MB · Text Classification · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/TrCOLA/tree/main)
- **[Wikinews Multilingual](https://huggingface.co/datasets/Fumika/Wikinews-multilingual)** — Multilingual Wikinews news articles with topic categories  
  2024-02-12 · 114 Turkish news articles (15,200 total across 33 languages) · 45.3 MB (all languages) · News Classification; Information Retrieval · CC BY 2.5 · Open · [Files](https://huggingface.co/datasets/Fumika/Wikinews-multilingual/tree/main)
- **[MultiTACRED](https://catalog.ldc.upenn.edu/LDC2024T09)** — Machine-translated multilingual relation-extraction sentences  
  2024 · Text Classification · LDC User Agreement for Non-Members · Paid
- **[SIB-200 (Turkish)](https://huggingface.co/datasets/Davlan/sib200)** — Topic classification of FLORES-200 sentences, 200+ languages  
  2023-09 · 1,004 Turkish rows · 162.9 KB (Turkish subset) · Text Classification · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/Davlan/sib200/tree/main)
- **[turkish-constitutional-court](https://huggingface.co/datasets/KocLab-Bilkent/turkish-constitutional-court)** — Constitutional Court decisions labeled violation or no violation  
  2023-02-18 · 1,290 court decisions · 10.8 MB · Text Classification · Open · [Files](https://huggingface.co/datasets/KocLab-Bilkent/turkish-constitutional-court/tree/main)
- **[TrClaim-19](https://github.com/YSKartal/TrClaim19)** — Turkish tweets for check-worthy claim detection  
  2020 · 2,188 deduplicated annotated tweets in v1.1; 2,287 in v1.0 · ~564 KB (GitHub repo) · Text Classification · Open · [Files](https://raw.githubusercontent.com/YSKartal/TrClaim19/main/trclaim19_v1_1.csv)
- **[Gender identification on Twitter](https://cloud.iyte.edu.tr/index.php/s/5DhqdlUCCdB60qG)** — Turkish Twitter gender-labeled dataset  
  2019-08 · 5,292 users; 100 tweets each · 24.7 MB · Text Classification · Open · [Files](https://cloud.iyte.edu.tr/index.php/s/5DhqdlUCCdB60qG/download)
- **[TTC-4900](https://www.kaggle.com/savasy/ttc4900)** — Turkish news text classification dataset  
  2017-12 · 4,900 Turkish news documents (7 categories x 700 each) · 5.52 MB · News Classification · Open
- **[1150 News](http://www.kemik.yildiz.edu.tr/veri_kumelerimiz.html)** — Turkish news articles for text categorization  
  2004-08-12 · 1,150 news articles across 5 categories · 3.8 MB · News Classification · Open · [Files](http://www.kemik.yildiz.edu.tr/data/File/1150haber.rar)
- **[75 News](http://www.kemik.yildiz.edu.tr/veri_kumelerimiz.html)** — Turkish news articles, five topics  
  2003-12-19 · 75 news articles across 5 topics · 348 KB · News Classification · Open · [Files](http://www.kemik.yildiz.edu.tr/data/File/75haber.zip)

### Named Entity Recognition, Intent & Slot Filling

- **[TR Robot Komut Yönlendirme](https://huggingface.co/datasets/mvdelibas/tr-robot-komut-yonlendirme)** — Turkish and code-switched robot manipulation commands across 11 classes  
  2026-11-27 · 4,179 commands across 11 classes (4,109 train, 70 test) · 861 KB · Intent & Slot Filling; Text Classification · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/mvdelibas/tr-robot-komut-yonlendirme/tree/main)
- **[VBM695 Clinical Turkish Corpus](https://huggingface.co/datasets/burakozmen/vbm695-clinical-turkish-corpus)** — Template-based synthetic Turkish clinical dialogues, NER, test audio  
  2026-11-09 · 160 sessions; 11,840 utterances; 275,905 tokens; 24 test clips (1.44 hours) · 195.8 MB · Named Entity Recognition; Summarization; Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/burakozmen/vbm695-clinical-turkish-corpus/tree/main)
- **[nm-kvkk-pii-6K](https://huggingface.co/datasets/newmindai/nm-kvkk-pii-6K)** — Synthetic Turkish documents with KVKK PII NER annotations  
  2026-09-17 · 5,780 synthetic documents; 28,761 mentions; 15,535 relations · 200.9 MB · Named Entity Recognition · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/newmindai/nm-kvkk-pii-6K/tree/main)
- **[DialogPII](https://zenodo.org/records/20863452)** — Synthetic translated PII dialogues and transcripts, 11 languages  
  2026-06-25 · 147 Turkish dialogues; 147 ASR transcripts; 9,924 PII spans · 7.1 MB (all languages) · Named Entity Recognition · CC BY 4.0 · Open
- **[Turkish Privacy PII NER Dataset](https://huggingface.co/datasets/BTX24/turkish-privacy-pii-ner)** — Synthetic PII spans for named-entity recognition  
  2026-05 · 103,923 Turkish rows · 15.7 MB · Named Entity Recognition · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/BTX24/turkish-privacy-pii-ner/tree/main)
- **[NakbaTR](https://github.com/sb-b/NakbaTR)** — Semi-automatically annotated Turkish Nakba news NER corpus  
  2024-12-17 · 4,041 sentences; 110,283 tokens; 9,463 entities · 2.1 MB · Named Entity Recognition · Open · [Files](https://github.com/sb-b/NakbaTR/tree/main)
- **[HisTR](https://huggingface.co/datasets/BUCOLIN/HisTR)** — Historical Turkish NER dataset spanning centuries  
  2024-12 · 811 annotated sentences · 256.5 KB · Named Entity Recognition · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/BUCOLIN/HisTR/tree/main)
- **[Vitamins and Supplements NER Dataset](https://huggingface.co/datasets/turkish-nlp-suite/vitamins-supplements-NER)** — Named entities in e-commerce and medical reviews  
  2023-09 · 2,472 Turkish rows · 1.8 MB · Named Entity Recognition · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/vitamins-supplements-NER/tree/main)
- **[turkish-nlp-suite/ATIS Turkish](https://github.com/turkish-nlp-suite/Atis_Turkish)** — Translated ATIS with transfer-learned intents and slots  
  2022-12 · 5,432 sentences · ~1.7 MB (GitHub repo) · Intent & Slot Filling · CC BY-SA 4.0 · Open
- **[Turkish-WikiNER](https://huggingface.co/datasets/turkish-nlp-suite/turkish-wikiNER)** — Wikipedia sentences re-annotated for NER, 18 labels  
  2022-10-30 · 19,967 sentences · 2.2 MB · Named Entity Recognition · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/turkish-wikiNER/tree/main)
- **[MASSIVE (Turkish)](https://huggingface.co/datasets/AmazonScience/massive)** — Intent and slot annotations across 51 languages  
  2022 · 16,521 Turkish utterances · 40.3 MB (all languages) · Intent & Slot Filling · CC BY 4.0 · Open · [Files](https://amazon-massive-nlu-dataset.s3.amazonaws.com/amazon-massive-dataset-1.1.tar.gz)
- **[SUNLP-Twitter-NER-Dataset](https://github.com/SU-NLP/SUNLP-Twitter-NER-Dataset)** — Named-entity span annotations for Turkish tweet IDs  
  2022 · 5,000 tweets · 394.6 KB · Named Entity Recognition · Apache-2.0 · Open
- **[xSID](https://github.com/mainlp/xsid)** — Cross-lingual slot and intent detection  
  2021 · 500 test; 300 validation sentences · 278 KB (Turkish subset) · Intent & Slot Filling · CC BY-SA 4.0 · Open · [Files](https://github.com/mainlp/xsid/tree/main/data)
- **[Multilingual ATIS](https://catalog.ldc.upenn.edu/LDC2019T04)** — Manually translated ATIS utterances in Hindi and Turkish  
  2019-02 · 5,871 Turkish utterances · Intent & Slot Filling · LDC User Agreement · Paid
- **[Tweet-Dataset-NER-SD](https://github.com/dkucuk/Tweet-Dataset-NER-SD)** — Named-entity recognition and stance detection in tweets  
  2019-01 · 1,065 tweets · 74.6 KB · Named Entity Recognition · Open · [Files](https://raw.githubusercontent.com/dkucuk/Tweet-Dataset-NER-SD/master/Tweet-Dataset-NER-SD.csv)
- **[WikiANN (Turkish)](https://huggingface.co/datasets/unimelb-nlp/wikiann)** — Named-entity tags for Turkish tokens  
  2019 · 40,000 Turkish sentences · 2.9 MB (Turkish subset) · Named Entity Recognition · Open · [Files](https://huggingface.co/datasets/unimelb-nlp/wikiann/tree/main)
- **[TWNERTC](https://data.mendeley.com/datasets/cdcztymf4k/1)** — Wikipedia sentences auto-annotated via large-scale gazetteers  
  2017 · ~700K sentences per version (6 versions) · 204 MB (Turkish subset) · Named Entity Recognition; Text Classification · Open
- **[NER-Turkish-News](https://github.com/dkucuk/NER-Turkish-News)** — Named-entity recognition in Turkish news  
  2016 · 1,425 entity annotations · 9.9 KB · Named Entity Recognition · Open · [Files](https://raw.githubusercontent.com/dkucuk/NER-Turkish-News/master/TR_VIT_Veri_Kumesi.zip)
- **[A Twitter NER data set](https://wt-public.emm4u.eu/Resources/2014_JRC_Twitter_TR_NER-dataset.zip)** — Turkish Twitter named entity annotations  
  2014 · 868 tweets; 1,322 entity annotations · 13.2 KB (compressed archive) · Named Entity Recognition · Open

### Morphology, Syntax & Text Processing

- **[Turkish Autocorrect Bench](https://huggingface.co/datasets/ekremcet/turkish-autocorrect-bench)** — Multi-track Turkish spelling and diacritic correction benchmark  
  2026-11-25 · 1,898 items across 8 tracks (340 dev, 1,558 test) · 735 KB · Morphology & Text Processing; Benchmarking · Open · [Files](https://huggingface.co/datasets/ekremcet/turkish-autocorrect-bench/tree/main)
- **[Reader-Based Turkish Sentence Difficulty](https://zenodo.org/records/22775520)** — Turkish sentences with linguistic features and reader difficulty  
  2026-07-16 · 800 sentences; 22,490 comprehension responses; 2,960 preference judgments · 8.8 MB · Morphology & Text Processing; Corpus Linguistics · Open
- **[TrMorphTestser](https://huggingface.co/datasets/turkish-nlp-suite/turkish-morph-analysis)** — Lexicon-generated Turkish morphological segmentation test set  
  2024-05 · 210,972 Turkish rows · 17.0 MB · Morphology & Text Processing · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/turkish-nlp-suite/turkish-morph-analysis/tree/main)
- **[trseg-41](https://github.com/alisafaya/mukayese)** — Sentence-segmentation benchmark from abstracts, news and tweets  
  2022-02 · 40,000 sentences; 456,000 words · 23.7 MB · Morphology & Text Processing · Open · [Files](https://github.com/alisafaya/mukayese/releases/download/v0.0.1/mukayese-datasets.tar.gz)
- **[trspell-10](https://github.com/alisafaya/mukayese)** — Synthetic misspellings of TS Corpus words  
  2022-02 · 10,000 word pairs · 261.1 KB · Morphology & Text Processing · Open · [Files](https://github.com/alisafaya/mukayese/releases/download/v0.0.1/mukayese-datasets.tar.gz)
- **[A semantically-annotated (based on UCCA) data set of 50 sentences from the METU-Sabancı treebank](https://github.com/necvabolucu/semantic-dataset)** — UCCA semantic annotations for METU-Sabancı Treebank sentences  
  2022 · 50 UCCA-annotated sentences · 167 KB · Dependency Parsing · Open · [Files](https://github.com/necvabolucu/semantic-dataset/tree/main/semantic-400)
- **[UD Turkish Kenet](https://universaldependencies.org/treebanks/tr_kenet/index.html)** — Treebank of Kenet wordnet dictionary examples  
  2021 · 18,687 sentences; 178,658 tokens · 13.1 MB · Dependency Parsing · CC BY-SA 4.0 · Open · [Files](https://github.com/UniversalDependencies/UD_Turkish-Kenet)
- **[UDer](https://ufal.mff.cuni.cz/universal-derivations)** — Turkish derivations extracted from Etymological WordNet  
  2021 · 7,774 Turkish lexemes; 5,837 relations · 68.4 MB (all languages) · Morphology & Text Processing · CC BY-SA 3.0 · Open · [Files](https://hdl.handle.net/11234/1-3247)
- **[Turkish Web Treebank (TWT)](https://github.com/google-research-datasets/turkish-treebanks/)** — Human-annotated morphosyntactic treebank  
  2020-03 · 4,851 sentences; 66,466 words · 7.4 MB · Dependency Parsing · Apache-2.0 · Open · [Files](https://github.com/google-research-datasets/turkish-treebanks/tree/master/data)
- **[UD Turkish BOUN](https://universaldependencies.org/treebanks/tr_boun/index.html)** — Manually annotated UD treebank of TNC sentences  
  2020 · 9,761 sentences; 121,835 tokens; 125,212 syntactic words · 9.9 MB · Dependency Parsing · CC BY-SA 4.0 · Open · [Files](https://github.com/UniversalDependencies/UD_Turkish-BOUN)
- **[#Turki$hTweets](https://github.com/atubakoksal/annotated_tweets)** — Annotated Turkish tweets for text normalization  
  2020 · 2,000 annotated tweets · 557.8 KB · Morphology & Text Processing · Open · [Files](https://raw.githubusercontent.com/atubakoksal/annotated_tweets/main/data.txt)
- **[TrMor2018](https://github.com/ai-ku/TrMor2018)** — Morphological analysis data for Turkish  
  2018 · 34,673 sentences; 460,669 tokens · ~27.2 MB (GitHub repo) · Morphology & Text Processing · MIT · Open · [Files](https://github.com/ai-ku/TrMor2018/tree/master/TrMor2018)
- **[2007 CoNLL Shared Task - Basque, Catalan, Czech & Turkish](https://catalog.ldc.upenn.edu/LDC2018T06)** — Dependency treebanks for four languages  
  2017-12 · Dependency Parsing · LDC User Agreement for Non-Members · Paid
- **[Linguistic Features in Turkish Word Representations](https://github.com/onurgu/linguistic-features-in-turkish-word-representations/releases/tag/v1.0)** — Turkish morphological word-analogy pairs  
  2017 · 15,133 noun and 14,231 verb inflection analogies · 127 KB · Morphology & Text Processing · Open · [Files](https://github.com/onurgu/linguistic-features-in-turkish-word-representations/releases/download/v1.0/analogy-test-set.zip)
- **[UniMorph](https://unimorph.github.io/)** — Cross-lingual inflectional morphology paradigms  
  2016-04 · 570,420 forms; 3,577 lemmas · 31.6 MB (Turkish subset) · Morphology & Text Processing · CC BY-SA 3.0 · Open · [Files](https://github.com/unimorph/tur)
- **[UD Turkish IMST](https://universaldependencies.org/treebanks/tr_imst/index.html)** — Semi-automatic conversion of the IMST treebank  
  2016 · 5,635 sentences; 56,422 tokens; 58,096 syntactic words · 4.9 MB · Dependency Parsing · CC BY-NC-SA 4.0 · Open · [Files](https://github.com/UniversalDependencies/UD_Turkish-IMST)
- **[A POS tagged data set of Turkish-German code switching](https://www.ims.uni-stuttgart.de/documents/team/ozlem/LAW2016.html)** — POS-tagged Turkish-German code-switching tweets  
  2016 · 1,029 tweets; 16,992 tokens · 184 KB (compressed archive) · Morphology & Text Processing · Open · [Files](https://www.ims.uni-stuttgart.de/documents/team/ozlem/data/LAW16data.tar.gz)
- **[2006 CoNLL Shared Task - Ten Languages](https://catalog.ldc.upenn.edu/LDC2015T11)** — Dependency treebanks for ten languages  
  2015-06 · Dependency Parsing · LDC User Agreement for Non-Members · Paid
- **[Abstract Corpus V2](https://tscorpus.com/corpora)** — Turkish scientific abstracts with POS tagging  
  2014 · 1,048,132 tokens from 6,234 scientific abstracts · Morphology & Text Processing · Registration Required

### Inference, Similarity & Information Retrieval

- **[Turkish Proverb Situations](https://huggingface.co/datasets/Kreb1907/turkish-proverb-situations)** — Hand-written Turkish everyday situations paired with proverbs and idioms  
  2026-11-29 · 750 situations paired with 250 proverbs and idioms (400 train, 350 test) · 159 KB · Information Retrieval; Inference & Semantic Similarity; Benchmarking · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/Kreb1907/turkish-proverb-situations/tree/main)
- **[Turkish NLI Constructed 1.5M v2](https://huggingface.co/datasets/GoktugD/turkish-nli-constructed-1.5m)** — Template-based synthetic Turkish natural language inference pairs  
  2026-08-11 · 1.5M pairs · 118.9 MB · Inference & Semantic Similarity · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/GoktugD/turkish-nli-constructed-1.5m/tree/main)
- **[Court of Cassation Caselaw Dataset](https://huggingface.co/datasets/newmindai/caselaw-retrieval)** — Yargıtay decisions with catchword retrieval queries  
  2026-01-16 · 1,381 decisions; 1,386 queries · 2.4 MB · Information Retrieval · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/newmindai/caselaw-retrieval/tree/main)
- **[Turkish Legal Özelge Corpus](https://huggingface.co/datasets/newmindai/regulation-retrieval)** — Turkish tax rulings with extracted legal retrieval queries  
  2026-01-16 · 23,587 tax rulings; 120,364 queries · 75.3 MB · Information Retrieval · Open · [Files](https://huggingface.co/datasets/newmindai/regulation-retrieval/tree/main)
- **[Turkish Law NLI Dataset](https://huggingface.co/datasets/Turkish-NLI/legal_nli_TR_V1)** — Turkish commercial court rulings paired for legal NLI  
  2024-10-13 · 484,283 pairs · 726 MB · Inference & Semantic Similarity · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/Turkish-NLI/legal_nli_TR_V1/tree/main)
- **[STSb-TR](https://github.com/verimsu/STSb-TR)** — Machine-translated Turkish version of STS Benchmark  
  2021 · 8,628 Turkish sentence pairs · 1.5 MB · Inference & Semantic Similarity · Open · [Files](https://raw.githubusercontent.com/verimsu/STSb-TR/main/stsb_tr.tsv)
- **[MultiNLI-TR](https://huggingface.co/datasets/boun-tabi/nli_tr)** — Machine-translated multi-genre Turkish NLI pairs  
  2020 · 412,702 Turkish sentence pairs · 75.5 MB (compressed archive) · Inference & Semantic Similarity · Open · [Files](https://nli-tr.s3.eu-central-1.amazonaws.com/multinli_tr_1.0.zip)
- **[SNLI-TR](https://huggingface.co/datasets/boun-tabi/nli_tr)** — Machine-translated Turkish sentence-pair entailment data  
  2020 · 570,152 Turkish sentence pairs · 40.3 MB (compressed archive) · Inference & Semantic Similarity · CC BY-SA 4.0 · Open · [Files](https://nli-tr.s3.eu-central-1.amazonaws.com/snli_tr_1.0.zip)
- **[XNLI](https://github.com/facebookresearch/XNLI)** — Cross-lingual natural language inference pairs  
  2018 · 112,500 total; 7,500 Turkish pairs · 17.9 MB (all languages) · Inference & Semantic Similarity · CC BY-NC 4.0 · Open · [Files](https://dl.fbaipublicfiles.com/XNLI/XNLI-1.0.zip)
- **[STS17 Crosslingual STS](https://huggingface.co/datasets/mteb/sts17-crosslingual-sts)** — SemEval-2017 human-annotated English-Turkish semantic textual similarity benchmark  
  2017 · 250 sentence pairs (English-Turkish) · 10.6 KB (Turkish subset) · Inference & Semantic Similarity; Benchmarking · Open · [Files](https://huggingface.co/datasets/mteb/sts17-crosslingual-sts/tree/main)
- **[TuPC-2016](https://osf.io/wp83a/)** — Turkish paraphrase-identification sentence corpus  
  2016-09 · 1,002 Turkish sentence pairs · 232 KB · Inference & Semantic Similarity · Open · [Files](https://osf.io/download/8xcrh/)
- **[Bilkent Information Retrieval on Turkish Texts](https://github.com/BilkentInformationRetrievalGroup/MilliyetCollectionTREC)** — Turkish newspaper information retrieval collection  
  2008 · 408,305 documents; 72 queries · ~448 MB (GitHub repo) · Information Retrieval · Open

### Corpus Linguistics & Language Identification

- **[Ottoman Ledger](https://huggingface.co/datasets/mkebiclioglu/ottoman-ledger)** — Structured Istanbul Sharia court records with Turkish and English translations  
  2026-11-30 · 163,705 historical events from 30,331 court records across 66 registers · 118.1 MB · Corpus Linguistics; Machine Translation; Named Entity Recognition · Open · [Files](https://huggingface.co/datasets/mkebiclioglu/ottoman-ledger/tree/main)
- **[TurEngMix](https://huggingface.co/datasets/ilydoa/TurEngMix)** — Turkish-English code-mixed Ekşi Sözlük social media posts  
  2026-09-02 · 5,549 posts (486,974 tokens); 15,012 annotated benchmark tokens · 4.5 MB · Language Identification; Named Entity Recognition; Benchmarking · Gated · [Files](https://huggingface.co/datasets/ilydoa/TurEngMix/tree/main)
- **[The Xi’an Multi-Language Learner Corpus](https://catalog.ldc.upenn.edu/LDC2025T03)** — Multilingual learner essays by Chinese students  
  2025-03 · 22 Turkish texts; 3,719 Turkish tokens · Corpus Linguistics · LDC User Agreement for Non-Members · Paid
- **[Türkçe Masallar](https://huggingface.co/datasets/umutphp/masallar)** — Folk tales compiled from Masal Masal Türkiye  
  2024-05 · 1,528 Turkish rows · 7.7 MB · Corpus Linguistics · MIT · Open · [Files](https://huggingface.co/datasets/umutphp/masallar/tree/main)
- **[A small code-switching corpus of Turkish-English](https://github.com/zeynepyirmibes/code-switching-tr-en)** — Language-tagged Turkish-English code-switching social media posts  
  2022-11 · 390 sentences · 99 KB · Language Identification · Open
- **[The Corpus of Turkish Youth Language (CoTY)](https://osf.io/ek4z8/)** — Spoken corpus of Turkish youth language  
  2022 · 168,748 tokens; 123 speakers · Corpus Linguistics · Application Required
- **[RUEG](https://doi.org/10.5281/zenodo.11234583)** — Bilingual heritage-speaker elicited narratives  
  2019-05 · 23.9 GB (all languages) · Corpus Linguistics · CC0 1.0 · Open
- **[Sözcü News Collection 2014](https://github.com/BilkentInformationRetrievalGroup/TUBITAK113E249)** — Turkish Sözcü newspaper articles with story-chain annotations  
  2017-08-08 · 1,656 Turkish news articles (Dec 2013 – Mar 2014) · 1.9 MB (compressed archive) · Corpus Linguistics; Information Retrieval · Open · [Files](https://github.com/BilkentInformationRetrievalGroup/TUBITAK113E249/blob/master/SozcuNewsCollection2014.rar)
- **[A code-switching corpus of Turkish-Dutch](https://aclanthology.org/D13-1084/)** — Turkish-Dutch online forum language identification  
  2013 · 2,338 posts; 18,030 Turkish tokens · Language Identification · Application Required · [Files](https://www.dongnguyen.nl/data.html)
- **[CHILDES/Altinkamis](https://talkbank.org/childes/access/Other/Turkish/Altinkamis.html)** — Turkish child lexicon acquisition study  
  2012-03 · 1 child, ages 1;4-2;4 · Corpus Linguistics · CC BY-NC-SA 4.0 · Registration Required
- **[TS Corpus V2](https://tscorpus.com/corpora)** — Annotated corpus built from BOUN Web Corpus  
  2012 · 491 million tokens · Corpus Linguistics; Language Modeling · Registration Required · [Files](https://cqpweb.tscorpus.com/cqpweb/ts_corpus_ver_2/)
- **[Turkish National Corpus (TNC)](https://www.tnc.org.tr/)** — Balanced contemporary Turkish written and spoken corpus  
  2012 · 50 million words from Turkish texts, 1990-2013 · Corpus Linguistics; Language Modeling · Non-commercial research use · Registration Required
- **[TDB](http://medid.ii.metu.edu.tr/index_eng.html)** — Turkish discourse corpus with connective annotations  
  2011 · 500,000-word subcorpus of the METU Turkish Corpus · Corpus Linguistics · Application Required
- **[CHILDES/Aksu](https://talkbank.org/childes/access/Other/Turkish/Aksu.html)** — Turkish child-adult conversation transcripts 1972-1973  
  2004-04 · 33 children, ages 2;0-4;8 · Corpus Linguistics · CC BY-NC-SA 4.0 · Registration Required
- **[6 Şubat Tweets](https://tscorpus.com/corpora)** — Turkish tweets after the February 6 earthquakes  
  4.9 million tokens · Corpus Linguistics · Registration Required
- **[Confess Corpus](https://tscorpus.com/corpora)** — Anonymous posts from a Turkish women's forum  
  450,000+ tokens; 15,053 entries · Corpus Linguistics · Registration Required
- **[Covid-19 TweetS](https://tscorpus.com/corpora)** — Turkish tweets from early Covid-19 pandemic  
  7.5+ million tokens · Corpus Linguistics · Registration Required

### Lexical Resources

- **[Anadil Kazakh Wordlist](https://huggingface.co/datasets/Anadilorg/Anadil_Kazakh_Wordlist)** — Bilingual Kazakh wordlists paired with Turkish and English  
  2026-10-26 · 65,297 Kazakh-Turkish pairs (28,577 Kazakh, 26,419 Turkish unique) · 1.63 MB (Turkish subset) · Lexical Resource; Machine Translation · Open · [Files](https://huggingface.co/datasets/Anadilorg/Anadil_Kazakh_Wordlist/tree/main)
- **[ottoman-place-names-gazetteer](https://huggingface.co/datasets/OttomanNLP/ottoman-place-names-gazetteer)** — Ottoman-to-modern Turkish place-name transliterations  
  2026-01 · 44,838 rows · 857.6 KB · Lexical Resource · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/OttomanNLP/ottoman-place-names-gazetteer/tree/main)
- **[GLOBAL Multilingual Lexical Data - Monolingual - Level 1](https://catalog.elra.info/en-us/repository/browse/ELRA-M0111_01/)** — Lexicographic word entries across 25 languages  
  2023-10 · Lexical Resource · ELRA VAR · Paid
- **[MULTIGLOSS Multilingual Glossaries - L1-English pair](https://catalog.elra.info/en-us/repository/browse/ELRA-M0112_01/)** — Bilingual word-sense glossary, Turkish-English  
  2023-10 · 13,133 Turkish words and expressions · Lexical Resource · ELRA VAR · Paid
- **[MULTIGLOSS Multilingual Glossaries - L1-English pair + 1 language](https://catalog.elra.info/en-us/repository/browse/ELRA-M0112_02/)** — Trilingual word-sense glossary including Turkish  
  2023-10 · 13,133 Turkish words/expressions, 17,015 senses · Lexical Resource · ELRA VAR · Paid
- **[GEOLINGUAL Multilingual Geographical Entity Tables](https://catalog.elra.info/en-us/repository/browse/ELRA-L0205/)** — Geographical entity names in multiple languages  
  2023 · 200 geographical entities (16 languages) · Lexical Resource · ELRA VAR · Paid
- **[GLOBAL Multilingual Lexical Data - Bilingual - Level 1](https://catalog.elra.info/en-us/repository/browse/ELRA-M0111_04/)** — Bilingual lexicographic core data resource  
  2023 · Lexical Resource · ELRA VAR · Paid
- **[TCL](https://aclanthology.org/W19-3308/)** — Automatically built Turkish connective lexicon  
  2022-01 · 113 connectives; 248 orthographic variants · 76 KB · Lexical Resource · Open · [Files](http://connective-lex.info/getfile.php?file=TCL.json)
- **[hunspell-tr](https://github.com/tdd-ai/hunspell-tr)** — Turkish spellchecking word list  
  2021-07 · 75,909 dictionary entries · 38.4 MB · Lexical Resource · MPL-2.0 · Open
- **[NRC-EIL](https://saifmohammad.com/WebPages/AffectIntensity.htm)** — Word emotion-intensity scores, machine-translated to Turkish  
  2020-03 · 9,829 Turkish entries · 29.6 MB (all languages) · Lexical Resource · Non-commercial research use · Open · [Files](https://saifmohammad.com/WebDocs/Lexicons/NRC-Emotion-Intensity-Lexicon.zip)
- **[WikiPron](https://github.com/CUNY-CL/wikipron)** — Multilingual word-pronunciation mining dataset  
  2020-03 · 12,321 broad; 2,784 narrow pronunciation pairs · 419 KB (Turkish subset) · Lexical Resource · Open · [Files](https://github.com/CUNY-CL/wikipron/tree/master/data/scrape/tsv)
- **[Cross Lingual Word Embeddings for Turkic Languages](https://github.com/elmurod1202/crosLingWordEmbTurk)** — Google Translate-generated Turkic-English bilingual dictionaries  
  2020 · 9,850-entry Turkish-English dictionary · 174 KB (Turkish subset) · Lexical Resource · Open · [Files](https://github.com/elmurod1202/crosLingWordEmbTurk/tree/master/bilingual-dictionaries/tr-en)
- **[ConceptNet Numberbatch](https://github.com/commonsense/conceptnet-numberbatch)** — Multilingual word embeddings from ConceptNet, word2vec, GloVe, OpenSubtitles  
  2019-08 · 51,308 Turkish entries · 3.19 GB (all languages) · Lexical Resource · CC BY-SA 4.0 · Open · [Files](https://conceptnet.s3.amazonaws.com/downloads/2019/numberbatch/numberbatch-19.08.txt.gz)
- **[KeNet](https://github.com/StarlangSoftware/TurkishWordNet)** — Turkish WordNet lexical database  
  2018 · 77,330 synsets; 109,049 members · 31.3 MB · Lexical Resource · CC BY-SA 4.0 · Open · [Files](https://github.com/StarlangSoftware/TurkishWordNet/raw/master/src/main/resources/turkish_wordnet.xml)
- **[NRC-VAD](https://saifmohammad.com/WebPages/nrc-vad.html)** — Valence-arousal-dominance word scores, machine-translated to Turkish  
  2018 · 19,971 Turkish entries (v1; v2.1 has no Turkish file) · 44.5 MB (all languages) · Lexical Resource · Non-commercial research use · Open · [Files](https://saifmohammad.com/WebDocs/Lexicons/NRC-VAD-Lexicon.zip)
- **[Collins Multilingual database (MLD) - PhraseBank](https://catalog.elra.info/en-us/repository/browse/ELRA-T0377/)** — Multilingual phrase bank across 28 languages  
  2016-07 · 2,000 phrases (28 languages) · Lexical Resource · ELRA END USER · Paid
- **[Collins Multilingual database (MLD) - WordBank](https://catalog.elra.info/en-us/repository/browse/ELRA-T0376/)** — Multilingual wordbank across 32 languages  
  2016-07 · 10,000 words per language (32 languages) · Lexical Resource · ELRA END USER · Paid
- **[Turkish Stop Words](https://github.com/ahmetax/trstop)** — Common Turkish filler words list  
  2016 · 285 stop words · 1.8 KB · Lexical Resource · MIT · Open · [Files](https://raw.githubusercontent.com/ahmetax/trstop/master/dosyalar/turkce-stop-words)
- **[SentiTurkNet](https://myweb.sabanciuniv.edu/rdehkharghani/sentiturknet-3/)** — Polarity scores for Turkish WordNet synsets  
  2015 · ~15,000 synsets · 1.6 MB · Lexical Resource · Open · [Files](https://myweb.sabanciuniv.edu/rdehkharghani/files/2023/12/SentiTurkNet.zip)
- **[NRC-EmoLex](https://saifmohammad.com/WebPages/AccessResource.htm)** — Word emotion associations, machine-translated to Turkish  
  2011 · 14,154 Turkish entries · 25.9 MB (all languages) · Lexical Resource · Non-commercial research use · Open · [Files](https://saifmohammad.com/WebDocs/Lexicons/NRC-Emotion-Lexicon.zip)
- **[TELL](https://linguistics.berkeley.edu/TELL/)** — Turkish lexicon with phonemic transcriptions  
  2009 · 30,000 Turkish words · 1.5 MB (compressed archive) · Lexical Resource · Open · [Files](https://linguistics.berkeley.edu/~tell/telldata.zip)
- **[ConceptNet](https://conceptnet.io/)** — Multilingual semantic network knowledge graph  
  2004 · 34.1M edges (153,090 Turkish); 65,892 Turkish terms · 498.0 MB (all languages) · Lexical Resource · CC BY-SA 4.0 · Open · [Files](https://s3.amazonaws.com/conceptnet/downloads/2019/edges/conceptnet-assertions-5.7.0.csv.gz)
- **[LORETO Thesaurus](https://catalog.elra.info/en-us/repository/browse/ELRA-T0089/)** — Multilingual hierarchical cross-referenced thesaurus  
  1997-01 · 800 total entries (all languages) · Lexical Resource · ELRA END USER / ELRA VAR · Paid
- **[BabelNet](https://babelnet.org/)** — Multilingual encyclopedic dictionary semantic network  
  Lexical Resource · BabelNet Non-Commercial license · Application Required

<sub>[back to contents](#contents)</sub>

## Speech & Audio

### Automatic Speech Recognition & Text-to-Speech

- **[TurkASR-Bench Synthetic Twins](https://huggingface.co/datasets/yagmurtuncer/turkasr-bench-twins)** — Synthetic voice-cloned Common Voice twins for ASR evaluation  
  2026-10-20 · 507 Common Voice sentences across 12 synthetic-twin conditions and 2 reference sets · 517.9 MB · Automatic Speech Recognition; Benchmarking · Gated · [Files](https://huggingface.co/datasets/yagmurtuncer/turkasr-bench-twins/tree/main)
- **[TurkASR-Bench TTS](https://huggingface.co/datasets/yagmurtuncer/turkasr-bench-tts)** — Synthetic Turkish TTS speech benchmark for ASR evaluation  
  2026-10-05 · 7,884 clips (13.1 hours, 9 TTS engines) plus 16 paired sets of 743 Common Voice sentences · 1.56 GB · Automatic Speech Recognition; Benchmarking · Gated · [Files](https://huggingface.co/datasets/yagmurtuncer/turkasr-bench-tts/tree/main)
- **[Alania Turkish Synthetic Speech](https://huggingface.co/datasets/cloud0day3/alania-synthetic-speech-tr)** — Synthetic 48 kHz Turkish speech, 2,752 voices  
  2026-09-30 · 2,037,461 clips; 3,411 hours; 2,752 synthetic voices · 717.5 GB · Text-to-Speech; Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/cloud0day3/alania-synthetic-speech-tr/tree/main)
- **[Antalia Turkish Single-Speaker Scripted Speech](https://huggingface.co/datasets/cloud0day3/antalia-voice-corpus)** — Studio-recorded single-speaker Turkish read speech, consented  
  2026-09-14 · 1,073 clips; 5.0 hours; 1 speaker · 867.2 MB · Text-to-Speech · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/cloud0day3/antalia-voice-corpus/tree/main)
- **[Freya-TR-Eval](https://huggingface.co/datasets/freyavoice/freya-tr-eval)** — Synthetic and sampled Turkish TTS evaluation sentences  
  2026-07-05 · 495 Turkish sentences · 129.2 KB · Text-to-Speech; Benchmarking · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/freyavoice/freya-tr-eval/tree/main)
- **[Common Voice Scripted Speech 26.0 - Turkish](https://mozilladatacollective.com/datasets/cmqinosfq00x4nr07gnk0rdf9)** — Crowdsourced Turkish read speech with community validation  
  2026-06 · 126,723 clips; 135.64 hours (130.1 validated); 1,829 speakers · 2.99 GB · Automatic Speech Recognition · CC0 1.0 · Registration Required
- **[YODAS v3](https://huggingface.co/datasets/espnet/yodas3.1)** — Weakly labeled multilingual YouTube speech, 48 kHz stereo  
  2026-06 · 38,494 Turkish videos · 478.3 GB (Turkish subset) · Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/espnet/yodas3.1/tree/main/data/tr)
- **[OpenBibleTTS](https://huggingface.co/datasets/multilingual-tts/open-bible)** — Aligned Open Bible read speech, 37 languages  
  2026-05-24 · 29,747 Turkish utterances; 63.5 hours · 9.74 GB (Turkish subset) · Text-to-Speech; Automatic Speech Recognition · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/multilingual-tts/open-bible/tree/main/Turkish)
- **[mu-bench](https://huggingface.co/datasets/sierra-research/mu-bench)** — Scripted banking phone-call utterances for multilingual ASR evaluation  
  2026-04-07 · 846 Turkish utterances; 50 conversations; 1.18 hours · 67.8 MB (Turkish subset) · Automatic Speech Recognition; Benchmarking · Gated · [Files](https://huggingface.co/datasets/sierra-research/mu-bench/tree/main)
- **[WorldSpeech](https://huggingface.co/datasets/disco-eth/WorldSpeech)** — Human-transcribed multilingual ASR speech, 127 language variants  
  2026-04 · 239,654 Turkish rows; 1,007.6 hours · 25.8 GB (Turkish subset) · Automatic Speech Recognition · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/disco-eth/WorldSpeech/tree/main/data/tr_tr)
- **[Turkish Speech Corpus (TSC) — Preprocessed Edition](https://huggingface.co/datasets/ulaspolat/tsc-tr-filtered-94h)** — Filtered Turkish Speech Corpus subset with speaker clusters  
  2026-01-05 · 94 hours (72,245 utterances) · 16.1 GB · Automatic Speech Recognition; Text-to-Speech · MIT · Open · [Files](https://huggingface.co/datasets/ulaspolat/tsc-tr-filtered-94h/tree/main)
- **[YODAS2-Sidon](https://huggingface.co/datasets/sarulab-speech/yodas2_sidon)** — Sidon speech-restored 24 kHz audio derived from YODAS2  
  2025-11-13 · 164 Turkish WebDataset shards (tr000 manual-caption, tr100 auto-caption) · 485.4 GB (Turkish subset) · Text-to-Speech; Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/sarulab-speech/yodas2_sidon/tree/main)
- **[tr-combined](https://huggingface.co/datasets/Codyfederer/tr-combined)** — Merged speech audio from 894 sources  
  2025-10 · 221,531 segments; 2,158 speakers · 85.2 GB · Automatic Speech Recognition; Text-to-Speech · CC BY 4.0 · Gated · [Files](https://huggingface.co/datasets/Codyfederer/tr-combined/tree/main)
- **[tr-full-dataset](https://huggingface.co/datasets/Codyfederer/tr-full-dataset)** — Merged speech audio from 88 sources  
  2025-08 · 41,427 segments; 222 speakers; 88 source datasets · 13.4 GB · Automatic Speech Recognition; Text-to-Speech · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/Codyfederer/tr-full-dataset/tree/main)
- **[CS-FLEURS](https://huggingface.co/datasets/byan/cs-fleurs)** — Synthetic code-switched speech derived from FLEURS  
  2025-07-06 · 4,713 Turkish clips; 15.0 hours · 1.88 GB (Turkish subset) · Automatic Speech Recognition; Machine Translation · Open · [Files](https://huggingface.co/datasets/byan/cs-fleurs/tree/main)
- **[Turkish Speech Corpus (TSC)](https://huggingface.co/datasets/issai/Turkish_Speech_Corpus)** — Transcribed Turkish speech corpus for ASR  
  2025-01 · 218.2 hours; 186,171 utterances · 21.4 GB · Automatic Speech Recognition · MIT · Open · [Files](https://huggingface.co/datasets/issai/Turkish_Speech_Corpus/tree/main)
- **[khanacademy-turkish](https://huggingface.co/datasets/ysdede/khanacademy-turkish)** — Turkish audio clips from Khan Academy  
  2024-12 · 27,096 Turkish rows · 1.2 GB · Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/ysdede/khanacademy-turkish/tree/main)
- **[khanacademy-turkish-math](https://huggingface.co/datasets/ysdede/khanacademy-turkish-math)** — Turkish Khan Academy math audio transcriptions  
  2024-12 · 42,836 rows · 1.8 GB · Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/ysdede/khanacademy-turkish-math/tree/main)
- **[FLEURS-R](https://huggingface.co/datasets/google/fleurs-r)** — Restored 24 kHz FLEURS speech for generation  
  2024-06-12 · 3,589 Turkish clips · 1.38 GB (Turkish subset) · Text-to-Speech; Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/google/fleurs-r/tree/main/data/tr_tr)
- **[YODAS](https://huggingface.co/datasets/espnet/yodas1.1)** — YouTube speech with manual and automatic captions  
  2024-02 · 4,656 hours (588.7 manual-caption; 4,067.7 automatic-caption) · 443.4 GB (Turkish subset) · Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/espnet/yodas1.1/tree/main)
- **[FLEURS](https://huggingface.co/datasets/google/fleurs)** — Multilingual read-speech benchmark covering 102 languages  
  2022-03 · 3,607 clips; 12.0 hours · 2.13 GB (Turkish subset) · Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/google/fleurs/tree/main/data/tr_tr)
- **[MediaSpeech Turkish v1.1 (SLR108)](https://www.openslr.org/108/)** — YouTube media speech segments, manually transcribed  
  2021 · 10 hours of Turkish media speech · 618 MB · Automatic Speech Recognition · CC BY 4.0 · Open · [Files](https://www.openslr.org/resources/108/TR.tgz)
- **[GlobalPhone Multilingual Model Package](https://catalog.elra.info/en-us/repository/browse/ELRA-S0399/)** — Multilingual acoustic modeling speech data  
  2018-10 · ~1 hour Turkish; 10 speakers · Automatic Speech Recognition · ELRA END USER / ELRA VAR · Paid
- **[IARPA Babel Turkish Language Pack IARPA-babel105b-v0.5](https://catalog.ldc.upenn.edu/LDC2016S10)** — Transcribed conversational and scripted Turkish telephone speech  
  2016-10-19 · ~213 hours · Automatic Speech Recognition; Keyword Spotting · IARPA Babel Turkish Agreement (Non-Member) · Paid
- **[Turkish Broadcast News Speech and Transcripts](https://catalog.ldc.upenn.edu/LDC2012S06)** — Manually transcribed Voice of America Turkish radio broadcasts  
  2012-05-16 · ~130 hours · Automatic Speech Recognition · LDC User Agreement · Paid
- **[Middle East Technical University Turkish Microphone Speech v 1.0](https://catalog.ldc.upenn.edu/LDC2006S33)** — Turkish microphone read speech with transcripts and alignments  
  2006-05-18 · ~5.6 hours; 120 speakers; 4,800 recordings · ~600 MB · Automatic Speech Recognition · LDC User Agreement for Non-Members · Paid
- **[GlobalPhone Turkish](https://catalog.elra.info/en-us/repository/browse/ELRA-S0206/)** — Transcribed Turkish newspaper read speech for ASR  
  2006-01 · ~17 hours; 100 speakers · Automatic Speech Recognition · ELRA END USER / ELRA VAR · Paid

### Language Identification, Keyword Spotting & Emotion

- **[Turkish Emotional Speech (100h)](https://huggingface.co/datasets/atasoglu/turkish-emotional-speech-100h)** — Synthetic expressive Turkish and code-switched emotional speech  
  2026-11-03 · 94,397 clips; 100.9 hours; 5 synthetic voices · 17.1 GB · Speech Emotion Recognition; Text-to-Speech; Automatic Speech Recognition · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/atasoglu/turkish-emotional-speech-100h/tree/main)
- **[Turkish Emotional Speech (11h)](https://huggingface.co/datasets/atasoglu/turkish-emotional-speech-11h)** — Synthetic expressive Turkish speech across eight emotions  
  2026-11-01 · 9,783 clips; 11.06 hours; 5 synthetic voices · 1.76 GB · Speech Emotion Recognition; Text-to-Speech; Automatic Speech Recognition · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/atasoglu/turkish-emotional-speech-11h/tree/main)
- **[VoxLingua107 (Turkish)](https://huggingface.co/datasets/TalTechNLP/voxlingua107_wds)** — Speech data for language-identification models  
  2025-08 · 6,628 hours total; ~59 hours Turkish · ~6.9 GB (Turkish subset) · Language Identification · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/TalTechNLP/voxlingua107_wds/tree/main)
- **[Multilingual Speech Commands (15 Languages, Augmented)](https://huggingface.co/datasets/artur-muratov/multilingual-speech-commands-15lang-zip)** — Augmented speech commands from MSWC and Kaggle datasets  
  2025-05-27 · 89,540 Turkish clips (72,600 train; 8,470 val; 8,470 test); 22 commands · 31.38 GB (all languages) · Keyword Spotting · Open · [Files](https://huggingface.co/datasets/artur-muratov/multilingual-speech-commands-15lang-zip/tree/main)
- **[Multilingual Spoken Words Corpus (MSWC)](https://huggingface.co/datasets/MLCommons/ml_spoken_words)** — Forced-aligned Common Voice keyword clips, 50 languages  
  2021-12-14 · 75,097 keyword clips; 29 hours · 1.27 GB (Turkish subset) · Keyword Spotting · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/MLCommons/ml_spoken_words/tree/main)
- **[CommonLanguage](https://zenodo.org/records/5036977)** — Balanced Common Voice subset for language identification  
  2021-06-28 · 824 Turkish clips; ~1 hour Turkish (45.1 hours total) · 3.76 GB (all languages) · Language Identification · CC BY 4.0 · Open · [Files](https://zenodo.org/api/records/5036977/files/CommonLanguage.tar.gz/content)
- **[TurEV-DB (Turkish Emotion-Voice Database)](https://github.com/Xeonen/TurEV-DB)** — Emotional Turkish word recordings in four emotions  
  2020-08 · 1,735 recordings; 82 words; 4 emotions · ~265.7 MB (GitHub repo) · Speech Emotion Recognition · Open · [Audio files](https://github.com/Xeonen/TurEV-DB/tree/master/Sound%20Source)
- **[2011 NIST Language Recognition Evaluation Test Set](https://catalog.ldc.upenn.edu/LDC2018S06)** — Multilingual telephone and broadcast speech for language identification  
  2018-08 · 204 hours (all languages) · Language Identification · LDC User Agreement for Non-Members · Paid
- **[Multi-Language Conversational Telephone Speech 2011 - Turkish](https://catalog.ldc.upenn.edu/LDC2017S09)** — Turkish conversational telephone speech for language identification  
  2017-05-15 · 18.6 hours; 87 calls · 975 MB · Language Identification · LDC User Agreement for Non-Members · Paid
- **[2009 NIST Language Recognition Evaluation Test Set](https://catalog.ldc.upenn.edu/LDC2014S06)** — Multilingual telephone and broadcast speech for language identification  
  2014-07 · 215 hours of speech across 23 languages and dialects · Language Identification · LDC User Agreement for Non-Members · Paid

### Voice Activity Detection & Speaker Verification

- **[TidyVoice (TidyM Trial Pairs)](https://huggingface.co/datasets/areffarhadi/tidyM-pairs)** — Common Voice-derived multilingual speaker verification trial pairs  
  2026-09-20 · 13,750 Turkish trial pairs (334 speakers; 1,055 utterances) · 320.6 MB (all languages) · Speaker Verification; Benchmarking · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/areffarhadi/tidyM-pairs/tree/main)
- **[Real-TurnTurk](https://huggingface.co/datasets/tugrulbayrak/Real-TurnTurk)** — Unscripted dyadic Turkish conversations with VAD and transcripts  
  2026-08-25 · 6 conversations; 6 speakers; 1.94 hours; 1,642 turns; 2,489 segments · 3.16 GB · Voice Activity Detection; Automatic Speech Recognition · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/tugrulbayrak/Real-TurnTurk/tree/main)
- **[Semantic-VAD EOT](https://huggingface.co/datasets/Scicom-intl/semantic-vad-eot)** — Multilingual end-of-turn detection clips with silence spans  
  2026-07-04 · 17,215 Turkish turns (~17 hours), plus 17,215 telephony copies · 484.5 MB (Turkish subset) · Voice Activity Detection · Open · [Files](https://huggingface.co/datasets/Scicom-intl/semantic-vad-eot/tree/main)
- **[Smart Turn Data v3.2 (Test)](https://huggingface.co/datasets/pipecat-ai/smart-turn-data-v3.2-test)** — Synthetic multilingual end-of-turn detection audio evaluation benchmark  
  2025-09-11 · 966 Turkish clips (31,527 total across 23 languages) · 4.84 GB (all languages) · Voice Activity Detection; Benchmarking · Open · [Files](https://huggingface.co/datasets/pipecat-ai/smart-turn-data-v3.2-test/tree/main)
- **[CommonBench](https://github.com/Mobile-Dialog-Systeme/CommonBench)** — Common Voice-derived multilingual speaker verification benchmark trials  
  2024-08-08 · 9,926 Turkish clips; 116 primary Turkish speakers · 3.35 GB (all languages) · Speaker Verification; Benchmarking · Open · [Files](https://cloud.ovgu.de/s/MGXi8ijXHSpsjEc)
- **[VoxTube](https://github.com/IDRnD/VoxTube)** — Multilingual YouTube speaker recognition metadata and timestamps  
  2023-06-05 · 97 Turkish speakers; 6,018 videos; 86,202 utterances; 95.8 hours · 1.43 MB (Turkish metadata) · Speaker Verification · CC BY-NC-SA 4.0 · Open · [Files](https://github.com/IDRnD/VoxTube/tree/main/resources)

### Audio Captioning

- **[Alania Turkish Speech Style Captions](https://huggingface.co/datasets/cloud0day3/alania-speech-captions-tr)** — Automatic bilingual speech-style captions for YODAS v3 Turkish  
  2026-10-01 · 835,267 segments; 2,398 hours; 15,138 YODAS v3 videos · 127.0 MB (annotations) · Audio Captioning; Text-to-Speech · Open · [Files](https://huggingface.co/datasets/cloud0day3/alania-speech-captions-tr/tree/main/data)
- **[Clotho Multilingual](https://huggingface.co/datasets/piyushsinghpasi/clotho-multilingual)** — Machine-translated multilingual Clotho audio captioning evaluation benchmark  
  2026-01-10 · 5,225 Turkish captions; 1,045 audio clips · 2.09 GB (all languages) · Audio Captioning; Information Retrieval; Benchmarking · Open · [Files](https://huggingface.co/datasets/piyushsinghpasi/clotho-multilingual/tree/main)
- **[AudioCaps Multilingual](https://huggingface.co/datasets/piyushsinghpasi/audiocaps-multilingual)** — Machine-translated multilingual AudioCaps audio captioning evaluation benchmark  
  2026-01-09 · 4,785 Turkish captions; 957 audio clips · 625.1 MB (all languages) · Audio Captioning; Information Retrieval; Benchmarking · Open · [Files](https://huggingface.co/datasets/piyushsinghpasi/audiocaps-multilingual/tree/main)

### Spoken Language Understanding & Translation

- **[TR Robot Sesli Komut](https://huggingface.co/datasets/mvdelibas/tr-robot-sesli-komut)** — Synthetic Turkish spoken robot commands across 16 TTS voices  
  2026-11-28 · 2,544 clips (2.23 hours; 2,475 train, 69 test) across 11 classes · 257.9 MB · Intent & Slot Filling; Automatic Speech Recognition · Open · [Files](https://huggingface.co/datasets/mvdelibas/tr-robot-sesli-komut/tree/main)
- **[CVSS-X](https://huggingface.co/datasets/lgris/CVSS-X)** — Synthetic English-to-28-language speech translation from Common Voice  
  2026-09-08 · 240,425 English-to-Turkish speech pairs · 94.6 GB (Turkish subset) · Machine Translation; Text-to-Speech · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/lgris/CVSS-X/tree/main/data/en-tr)
- **[TR↔HI Parallel Speech v2](https://huggingface.co/datasets/tiny-aya-translate/tr-hi-parallel-speech-v2)** — Synthetic Turkish-Hindi parallel speech generated with OmniVoice TTS  
  2026-05-20 · 53,506 parallel speech rows (~911 hours total across 14 synthetic voices) · 11.1 GB (all languages) · Machine Translation; Text-to-Speech · Open · [Files](https://huggingface.co/datasets/tiny-aya-translate/tr-hi-parallel-speech-v2/tree/main)
- **[VoxSumm](https://huggingface.co/datasets/McGill-NLP/speech-translation-and-summarization)** — Synthetic spoken news derived from CrossSum  
  2026-05-06 · 410 Turkish-English pairs; 24.0 Turkish hours · 4.19 GB (Turkish subset) · Machine Translation; Summarization · Open · [Files](https://huggingface.co/datasets/McGill-NLP/speech-translation-and-summarization/tree/main/data/english_centric)
- **[SIB-Fleurs](https://huggingface.co/datasets/WueNLP/sib-fleurs)** — SIB-200 topic classification aligned with FLEURS speech  
  2024-12 · 923 Turkish rows · 1.35 GB (Turkish subset) · Text Classification · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/WueNLP/sib-fleurs/tree/main/data/tur_Latn)
- **[2M-Belebele](https://huggingface.co/datasets/facebook/2M-Belebele)** — Speech Belebele comprehension recordings in 74 languages  
  2024-12 · 300 Turkish rows · 5.47 GB (Turkish subset) · Question Answering · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/facebook/2M-Belebele/tree/main/data/lang=tur_Latn)
- **[Belebele-Fleurs](https://huggingface.co/datasets/WueNLP/belebele-fleurs)** — Belebele reading comprehension aligned with FLEURS speech  
  2024-11-25 · 706 Turkish rows · 2.02 GB (Turkish subset) · Question Answering · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/WueNLP/belebele-fleurs/tree/main/data/tur_Latn)
- **[Speech-MASSIVE](https://huggingface.co/datasets/FBK-MT/Speech-MASSIVE)** — Multilingual spoken language understanding, 12 languages  
  2024-06 · 2,148 Turkish clips; 2.3 hours · 720.9 MB (Turkish subset) · Intent & Slot Filling; Automatic Speech Recognition · CC BY-NC-SA 4.0 · Open · [Files](https://huggingface.co/datasets/FBK-MT/Speech-MASSIVE/tree/main/tr-TR)
- **[CoVoST 2](https://github.com/facebookresearch/covost)** — Multilingual speech-to-text translation corpus  
  2020-07 · 12,365 Turkish-to-English translations · 281 KB (tr-en translations) · Machine Translation · CC0 1.0 · Open · [Files](https://dl.fbaipublicfiles.com/covost/covost_v2.tr_en.tsv.tar.gz)

### Pronunciation & Audio Lexicons

- **[Türkçe Okunuş Sözlüğü](https://huggingface.co/datasets/barevreni/turkce-okunus-sozlugu)** — Turkish TTS pronunciation lexicon for foreign names, brands, and terms  
  2026-11-26 · 1,632 entries across 19 categories · 53.7 KB · Lexical Resource; Text-to-Speech · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/barevreni/turkce-okunus-sozlugu/tree/main)
- **[AUDIO Human Voice Pronunciations - Turkish](https://catalog.elra.info/en-us/repository/browse/ELRA-S0490_21/)** — Turkish word and phrase pronunciation audio  
  2023 · 6,491 Turkish pronunciation entries · Lexical Resource · ELRA VAR · Paid
- **[VoxCommunis](https://huggingface.co/datasets/pacscilab/VoxCommunis)** — Common Voice forced phonetic alignments, lexicon, speaker scores  
  2022-06 · 113,605 Turkish TextGrids; 118,586 clips (121.9 hours, 1,588 speakers); 48,611 lexicon entries · 187.5 MB (Turkish subset) · Lexical Resource; Automatic Speech Recognition; Speaker Verification · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/pacscilab/VoxCommunis/tree/main)
- **[Collins Multilingual database (MLD) – PhraseBank with audio files](https://catalog.elra.info/en-us/repository/browse/ELRA-S0383/)** — Multilingual phrasebank with native-speaker audio  
  2016-07 · 2,000 Turkish phrases with audio · Lexical Resource · ELRA END USER · Paid
- **[Collins Multilingual database (MLD) – WordBank with audio files](https://catalog.elra.info/en-us/repository/browse/ELRA-S0382/)** — Multilingual word lexicon with native-speaker audio  
  2016-07 · 10,000 Turkish words with audio · Lexical Resource · ELRA END USER · Paid
- **[GlobalPhone Turkish Pronunciation Dictionary](https://catalog.elra.info/en-us/repository/browse/ELRA-S0361/)** — Turkish pronunciation dictionary in Romanized script  
  2013-09 · 31,330 entries / 31,087 Turkish words · Lexical Resource · ELRA END USER / ELRA VAR · Paid

<sub>[back to contents](#contents)</sub>

## Vision, OCR & Multimodal

### Image Captioning

- **[PD12M-Turkish-Images-cleaned_37k](https://huggingface.co/datasets/umarigan/PD12M-Turkish-Images-cleaned_37k)** — Subset of PD12M Turkish captions with images bundled  
  2025-07 · 37,711 rows · 92.2 GB · Image Captioning · Open · [Files](https://huggingface.co/datasets/umarigan/PD12M-Turkish-Images-cleaned_37k/tree/main)
- **[image-captioning-turkish](https://huggingface.co/datasets/ituperceptron/image-captioning-turkish)** — LLM-translated BLIP3o captions with generated VQA pairs  
  2025-05 · 1,046,234 Turkish rows · 63.8 GB · Image Captioning · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/ituperceptron/image-captioning-turkish/tree/main)
- **[image-dataset](https://huggingface.co/datasets/ozertuu/image-dataset)** — Images with Turkish translations of English descriptions  
  2025-04 · 26,002 rows · 856.3 MB · Image Captioning · Open · [Files](https://huggingface.co/datasets/ozertuu/image-dataset/tree/main)
- **[turkish-image-description-datasetV2](https://huggingface.co/datasets/ozertuu/turkish-image-description-datasetV2)** — Turkish translations of English image descriptions  
  2025-04 · 19,610 rows · 815.6 MB · Image Captioning · Open · [Files](https://huggingface.co/datasets/ozertuu/turkish-image-description-datasetV2/tree/main)
- **[PD12M Turkish](https://huggingface.co/datasets/umarigan/PD12M-Turkish)** — Translated text-to-image captions, Turkish  
  2024-12 · 12,249,454 rows · 3.6 GB · Image Captioning · CDLA-Permissive-2.0 · Open · [Files](https://huggingface.co/datasets/umarigan/PD12M-Turkish/tree/main)
- **[flickr8k-tr-detailed-captions](https://huggingface.co/datasets/atasoglu/flickr8k-turkish-detailed-captions)** — Detailed captions generated by GPT-4o-mini  
  2024-10 · 8,000 Turkish rows · 1.1 GB · Image Captioning · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/atasoglu/flickr8k-turkish-detailed-captions/tree/main)
- **[flickr30k-tr](https://huggingface.co/datasets/atasoglu/flickr30k-turkish)** — Machine-translated Flickr30k image captions  
  2024-07 · 31,014 rows · 4.3 GB · Image Captioning · Open · [Files](https://huggingface.co/datasets/atasoglu/flickr30k-turkish/tree/main)
- **[flickr8k-tr-mt](https://huggingface.co/datasets/atasoglu/flickr8k-turkish-mt)** — Machine-translated Flickr8k image captions  
  2024-07 · 8,000 rows · 1.1 GB · Image Captioning · Open · [Files](https://huggingface.co/datasets/atasoglu/flickr8k-turkish-mt/tree/main)
- **[Turkish Clip Dataset](https://huggingface.co/datasets/umarigan/turkish_clip_dataset_with_text_embeddings)** — Turkish image-caption pairs from LAION-COCO-NLLB for CLIP  
  2024-01 · 410,017 rows · 30.1 GB · Image Captioning · Open · [Files](https://huggingface.co/datasets/umarigan/turkish_clip_dataset_with_text_embeddings/tree/main)
- **[LAION-COCO translated to 200 languages](https://huggingface.co/datasets/visheratin/laion-coco-nllb)** — Machine-translated LAION-COCO image captions, 200 languages  
  2023-06 · 893,884 rows (all languages) · 10.4 GB (all languages) · Image Captioning · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/visheratin/laion-coco-nllb/tree/main)
- **[laion2B-multi-turkish-subset](https://huggingface.co/datasets/mcemilg/laion2B-multi-turkish-subset)** — Image-text pairs from LAION-5B  
  2022-11 · 34,638,627 Turkish rows · 4.7 GB · Image Captioning · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/mcemilg/laion2B-multi-turkish-subset/tree/main)
- **[Crossmodal-3600 (XM3600)](https://google.github.io/crossmodal-3600/)** — Human captions for 3,600 images in 36 languages  
  2022-10-10 · 3,600 images; 7,233 Turkish captions · 333.1 MB (all languages) · Image Captioning · CC BY 4.0 · Open · [Captions](https://google.github.io/crossmodal-3600/web-data/captions.zip)
- **[xFlickr&CO](https://github.com/e-bug/iglue/tree/main/datasets/xFlickrCO)** — Crowdsourced multilingual Flickr30K and COCO retrieval captions  
  2022-01-27 · 2,100 Turkish captions · 314.2 KB (Turkish captions) · Image Captioning; Information Retrieval; Benchmarking · Open · [Turkish captions](https://github.com/e-bug/iglue/tree/main/datasets/xFlickrCO/annotations/tr)
- **[Cross-lingual Test Dataset XTD10](https://github.com/adobe-research/Cross-lingual-Test-Dataset-XTD10)** — Crowdsourced multilingual MSCOCO test captions, 1,000 images  
  2020-12-10 · 1,000 Turkish captions · 71.8 KB (Turkish subset) · Image Captioning · Adobe Research License · Open · [Turkish captions](https://github.com/adobe-research/Cross-lingual-Test-Dataset-XTD10/blob/main/XTD10/test_1kcaptions_tr.txt)
- **[MSVD-Turkish](https://hucvl.github.io/MSVD-Turkish/)** — Reviewed machine translations of MSVD video captions  
  2020-12 · 1,970 videos; 77,592 Turkish captions · 26.0 MB (compressed archive) · Image Captioning · Open · [Captions](https://hucvl.github.io/MSVD-Turkish/en_tr.lc.nopunc.tsv.zip)
- **[TasvirEt](https://semihyagcioglu.com/projects/tasviret/)** — Human-written Turkish captions for Flickr8k images  
  2016 · 16,037 Turkish captions for 8,000 images · 952.4 KB (compressed archive) · Image Captioning · Open · [Files](https://vision.cs.hacettepe.edu.tr/files/ff1082bf8f613d4a67e4c89a697288e6.zip)

### Visual Question Answering & Document Retrieval

- **[MInfoVisQA](https://huggingface.co/datasets/arnodjiang/MInfoVisQA)** — Translated multilingual chart and table VQA benchmark  
  2026-09-17 · 128 Turkish visuals; 384 Turkish-visual QA rows · 1.34 GB (all languages) · Visual Question Answering; Benchmarking · Open · [Files](https://huggingface.co/datasets/arnodjiang/MInfoVisQA/tree/main)
- **[MMCultureQA (SemEval 2027)](https://huggingface.co/datasets/QCRI/MMCQA-SemEval27)** — Multilingual cultural visual QA with synthetic speech  
  2026-06-14 · 11,851 Turkish visual QA pairs · 7.83 GB (Turkish subset) · Visual Question Answering; Benchmarking · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/QCRI/MMCQA-SemEval27/tree/main)
- **[TR-DocVQA-Synth](https://huggingface.co/datasets/Ethosoft/TR-DocVQA-Synth)** — Synthetic Turkish invoices, contracts and offers with questions  
  2026-06 · 15,000 document images; 235,000 question-answer pairs · 5.15 GB · Visual Question Answering · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/Ethosoft/TR-DocVQA-Synth/tree/main)
- **[S-Chain](https://huggingface.co/datasets/leduckhai/S-Chain)** — Translated medical MRI visual chain-of-thought with boxes  
  2025-09-07 · 12,325 Turkish examples · 2.13 GB (Turkish subset) · Visual Question Answering; Instruction Tuning · Open · [Files](https://huggingface.co/datasets/leduckhai/S-Chain/tree/main/Turkish)
- **[unsloth-pmc-vqa-tr](https://huggingface.co/datasets/nezahatkorkmaz/unsloth-pmc-vqa-tr)** — Turkish medical VQA text; images not bundled  
  2025-05 · 186,033 rows · 244.6 MB · Visual Question Answering · Open · [Files](https://huggingface.co/datasets/nezahatkorkmaz/unsloth-pmc-vqa-tr/tree/main)
- **[Turkish-medical-visual-question-answering-LLaVa-dataset](https://huggingface.co/datasets/nezahatkorkmaz/Turkish-medical-visual-question-answering-LLaVa-dataset)** — Turkish-translated radiology visual question-answering pairs  
  2025-03 · 314 images; 3,515 Turkish QA pairs · 17.9 MB · Visual Question Answering · MIT · Open · [Files](https://huggingface.co/datasets/nezahatkorkmaz/Turkish-medical-visual-question-answering-LLaVa-dataset/tree/main)
- **[pisc-tr](https://huggingface.co/datasets/berhaan/pisc-tr)** — Translated LLaVA-CoT PISC social-relationship visual QA  
  2024-12 · 948 rows · 146.8 MB · Visual Question Answering · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/berhaan/pisc-tr/tree/main)
- **[bilim_teknik_mini_colpali](https://huggingface.co/datasets/muhammetfatihaktug/bilim_teknik_mini_colpali)** — Science-magazine page images with model-generated Turkish retrieval queries  
  2024-12 · 4,504 Turkish rows · 486.4 MB · Information Retrieval · MIT · Open · [Files](https://huggingface.co/datasets/muhammetfatihaktug/bilim_teknik_mini_colpali/tree/main)
- **[tr-textbook-ColPali](https://huggingface.co/datasets/selimc/tr-textbook-ColPali)** — Textbook page images with model-generated Turkish retrieval queries  
  2024-12 · 2,999 rows · 269.4 MB · Information Retrieval · Open · [Files](https://huggingface.co/datasets/selimc/tr-textbook-ColPali/tree/main)

### Multimodal Instruction Tuning & Preference Optimization

- **[PangeaIns](https://huggingface.co/datasets/neulab/PangeaInstruct)** — Multilingual multimodal instructions, 39 languages  
  2024-10 · 6,450,624 total; 140.7K Turkish instances · 789.4 GB (all languages) · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/neulab/PangeaInstruct/tree/main)
- **[TR-VLM-DPO-Dataset](https://huggingface.co/datasets/ucsahin/TR-VLM-DPO-Dataset)** — Turkish image-prompt chosen and rejected preference pairs  
  2024-09 · 10,000 image-question examples · 1.4 GB · Preference Optimization · Open · [Files](https://huggingface.co/datasets/ucsahin/TR-VLM-DPO-Dataset/tree/main)
- **[TurkishLLaVA Pretrain Dataset](https://huggingface.co/datasets/ytu-ce-cosmos/Turkish-LLaVA-Pretrain)** — Machine-translated LLaVA CC3M pretraining data  
  2024-08 · 595,375 Turkish rows · 13.2 GB · Instruction Tuning · MIT · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/Turkish-LLaVA-Pretrain/tree/main)
- **[Turkish-LLaVA-Finetune](https://huggingface.co/datasets/ytu-ce-cosmos/Turkish-LLaVA-Finetune)** — Turkish LLaVA finetuning conversations; images not bundled  
  2024-08 · 522,611 rows · 996.5 MB · Instruction Tuning · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/Turkish-LLaVA-Finetune/tree/main)
- **[LLaVA1.5-Data-Turkish](https://huggingface.co/datasets/99eren99/LLaVA1.5-Data-Turkish)** — Machine-translated LLaVA 1.5 instruction and pretrain data  
  2024-07 · 1,186,314 samples (558,128 pretrain; 628,186 instruction) · 1.0 GB · Instruction Tuning · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/99eren99/LLaVA1.5-Data-Turkish/tree/main)

### Multimodal Benchmarking

- **[MM-JudgeBench](https://huggingface.co/datasets/tahmedge/MM-JudgeBench)** — Translated multilingual multimodal preference benchmark, 25 languages  
  2026-06-23 · 6,700 Turkish preference pairs (13,400 rows) · 1.37 GB (all languages) · Benchmarking; Preference Optimization · Open · [Files](https://huggingface.co/datasets/tahmedge/MM-JudgeBench/tree/main)
- **[TUBITAK Science Olympiad Dataset](https://huggingface.co/datasets/ytu-ce-cosmos/tubitak-science-olympiad-tr)** — Science Olympiad multiple-choice and open questions  
  2026-03 · 2,698 Turkish rows · 528.9 MB · Benchmarking · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/tubitak-science-olympiad-tr/tree/main)
- **[Turkish Visual Reasoning Dataset](https://huggingface.co/datasets/Berkesule/Turkish-Visual-Reasoning-Dataset)** — Translated visual reasoning sets plus BİLSEM questions  
  2026-02 · 3,775 rows · 146.6 MB · Benchmarking · Open · [Files](https://huggingface.co/datasets/Berkesule/Turkish-Visual-Reasoning-Dataset/tree/main)
- **[MMStar_tr](https://huggingface.co/datasets/kesimeg/MMStar_tr)** — Translated and manually verified MMStar benchmark  
  2025-10 · 1,500 Turkish rows · 42.2 MB · Benchmarking · Open · [Files](https://huggingface.co/datasets/kesimeg/MMStar_tr/tree/main)
- **[YKSBench](https://huggingface.co/datasets/metu-yks/yksbench)** — Visually grounded exam-style reasoning benchmark  
  2025-08 · 2,047 rows · 214.9 MB · Benchmarking · Open · [Files](https://huggingface.co/datasets/metu-yks/yksbench/tree/main)
- **[AyaVisionBench](https://huggingface.co/datasets/CohereLabs/AyaVisionBench)** — Machine-translated multilingual image-question pairs, 23 languages  
  2025-03 · 135 Turkish rows · 58.1 MB (Turkish subset) · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/CohereLabs/AyaVisionBench/tree/main)
- **[m-WildVision](https://huggingface.co/datasets/CohereLabs/m-WildVision)** — Machine-translated multilingual vision-LLM evaluation prompts  
  2025-03 · 500 Turkish rows · 134.8 MB (Turkish subset) · Benchmarking · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/CohereLabs/m-WildVision/tree/main)
- **[MVL-SIB](https://huggingface.co/datasets/WueNLP/mvl-sib)** — Image-sentence topical matching benchmark, 205 languages  
  2025-01 · 1,004 Turkish sentences · 203.7 MB (all languages) · Benchmarking · Open · [Files](https://huggingface.co/datasets/WueNLP/mvl-sib/tree/main/data)
- **[ALM-Bench](https://huggingface.co/datasets/MBZUAI/ALM-Bench)** — Multilingual multimodal evaluation benchmark  
  2024-11 · 22,763 total; 305 Turkish · 2.13 GB (all languages) · Benchmarking · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/MBZUAI/ALM-Bench/tree/main)
- **[VisIT-Bench-tr](https://huggingface.co/datasets/TFLai/VisIT-Bench-tr)** — Translated VisIT-Bench multimodal instruction benchmark  
  2024-08 · 574 Turkish rows · 335.4 MB · Benchmarking · Open · [Files](https://huggingface.co/datasets/TFLai/VisIT-Bench-tr/tree/main)
- **[Turkish VLM-Mix Benchmark](https://huggingface.co/datasets/ucsahin/Turkish-VLM-Mix-Benchmark)** — Translated multimodal samples from multiple VLM datasets  
  2024-08 · 35,288 rows · 4.43 GB · Benchmarking · Open · [Files](https://huggingface.co/datasets/ucsahin/Turkish-VLM-Mix-Benchmark/tree/main)
- **[MaRVL](https://marvl-challenge.github.io/)** — Culturally grounded visual reasoning in five languages  
  2021-09 · 1,180 Turkish statements · 2.47 GB (all languages) · Benchmarking · Open · [Files](https://dataverse.scholarsportal.info/dataset.xhtml?persistentId=doi:10.5683/SP3/42VZ4P)

### OCR & Handwriting Recognition

- **[MFHD](https://github.com/mtutar/MFHD)** — Handwritten Turkish characters and digits with writer gender and education labels  
  2026-12-04 · 1,160,000 handwritten Turkish letter images (580,000 uppercase, 580,000 lowercase) and 200,000 digits from 20,000 writers · 1.28 GB (GitHub repo) · OCR & Handwriting Recognition · Non-commercial research use · Open · [Files](https://github.com/mtutar/MFHD/tree/main)
- **[Turkic OCR Generated Data](https://huggingface.co/datasets/treoa/turkic-ocr-generated-data)** — Synthetic handwriting, typed line, and page OCR across 9 Turkic languages  
  2026-11-26 · 21,572 Turkish items (13,617 handwritten, 6,815 typed, 689 clutter, 451 pages); 206,619 total across 9 Turkic languages · 2.54 GB (all languages) · OCR & Handwriting Recognition · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/treoa/turkic-ocr-generated-data/tree/main)
- **[TurkishOCR-Bench](https://huggingface.co/datasets/moganai/TurkishOCR-Bench)** — Page-level Turkish OCR benchmark across ten document categories  
  2026-11-10 · 488 page images; 368 documents; 10 categories · 255.8 MB · OCR & Handwriting Recognition; Benchmarking · Open · [Files](https://huggingface.co/datasets/moganai/TurkishOCR-Bench/tree/main)
- **[Ottoman Turkish HTR Benchmark (Gold-500)](https://huggingface.co/datasets/OttomanNLP/benchmark-test-images)** — Unlabeled Ottoman manuscript lines for blind HTR benchmarking  
  2026-11-07 · 500 unlabeled line images; 4 scripts · 49.2 MB (compressed archive) · OCR & Handwriting Recognition; Benchmarking · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/OttomanNLP/benchmark-test-images/tree/main)
- **[Ottoman Turkish Printed Pages](https://huggingface.co/datasets/enesyila/ottoman-turkish-printed-pages)** — Page images from 62 Ottoman printed volumes  
  2026-10-27 · 25,447 page images; 62 volumes · 8.25 GB · OCR & Handwriting Recognition · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/enesyila/ottoman-turkish-printed-pages/tree/main)
- **[Turkish Synthetic Documents](https://huggingface.co/datasets/moganai/turkish-synthetic-documents)** — Synthetic Turkish documents with OCR and QA  
  2026-10-11 · 200,000 document images · 23.3 GB · OCR & Handwriting Recognition; Visual Question Answering · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/moganai/turkish-synthetic-documents/tree/main)
- **[Werea Turkish Enterprise Documents v2](https://huggingface.co/datasets/Werea-co/werea-tr-doc-ocr-enterprise-v2)** — Synthetic Turkish enterprise document images with Markdown OCR ground truth  
  2026-08-19 · 13,860 synthetic document pages (12,960 train, 900 test; 12 document types across 3 capture conditions) · 2.13 GB · OCR & Handwriting Recognition · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/Werea-co/werea-tr-doc-ocr-enterprise-v2/tree/main)
- **[Akis-Ottoman-Dataset (HF OttomanNLP)](https://huggingface.co/datasets/OttomanNLP/Akis-Ottoman-Dataset)** — Ottoman document line images with transcriptions  
  2026-08 · 8,036 line images · 583.0 MB · OCR & Handwriting Recognition · Apache-2.0 · Open · [Files](https://huggingface.co/datasets/OttomanNLP/Akis-Ottoman-Dataset/tree/main)
- **[CHURRO Ottoman Turkish Subset (HF OttomanNLP)](https://huggingface.co/datasets/OttomanNLP/CHURRO-Ottoman-Turkish-Subset)** — Historical Ottoman documents from CHURRO-DS  
  2026-08 · 237 images · 550.1 MB · OCR & Handwriting Recognition · Open · [Files](https://huggingface.co/datasets/OttomanNLP/CHURRO-Ottoman-Turkish-Subset/tree/main)
- **[OpenITI-MAKHZAN Ottoman Lines (HF OttomanNLP)](https://huggingface.co/datasets/OttomanNLP/OpenITI-MAKHZAN-Ottoman-Lines)** — Ottoman Turkish line images derived from OpenITI MAKHZAN  
  2026-07 · 3,654 line images · 566.1 MB · OCR & Handwriting Recognition · CC BY-NC-SA 4.0 · Open · [Files](https://huggingface.co/datasets/OttomanNLP/OpenITI-MAKHZAN-Ottoman-Lines/tree/main)
- **[Osmanlıca Ekmek ve Nişasta Kitabı](https://huggingface.co/datasets/dijitaltarimkutuphanesi/OsmanlicaEkmekveNisastaKitabi)** — Ottoman-script book on bread-making, 1915  
  2026-07 · 16 page images · 3.5 MB · OCR & Handwriting Recognition · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/dijitaltarimkutuphanesi/OsmanlicaEkmekveNisastaKitabi/tree/main)
- **[OCRTurk](https://github.com/metunlp/ocrturk)** — Turkish PDF document OCR and parsing benchmark  
  2026-02-03 · 180 document pages · 81.0 MB · OCR & Handwriting Recognition; Benchmarking · Open · [Files](https://github.com/metunlp/ocrturk/tree/main/data)
- **[Turkish OCR Synthetic Dataset (emredeveloper)](https://huggingface.co/datasets/emredeveloper/turkish-ocr)** — Synthetic images with Turkish text for OCR  
  2025-11 · 1,388 images; 1,000 documented transcriptions · 409.7 MB · OCR & Handwriting Recognition · MIT · Open · [Files](https://huggingface.co/datasets/emredeveloper/turkish-ocr/tree/main)
- **[turkce-kitap](https://huggingface.co/datasets/ytu-ce-cosmos/turkce-kitap)** — Book-cover question-answer conversations with image links  
  2024-08 · 108,355 rows · 120.2 MB · OCR & Handwriting Recognition · Open · [Files](https://huggingface.co/datasets/ytu-ce-cosmos/turkce-kitap/tree/main)
- **[STS-TR (Synthetic Turkish Scene Text)](https://www.kaggle.com/datasets/serdaryildiz/synthetic-turkish-scene-text-recognition-dataset)** — Synthetic Turkish scene text images  
  2024 · 12M+ synthetic scene-text images · 75.6 GB · OCR & Handwriting Recognition · CC BY-NC 4.0 · Open
- **[TS-TR (Turkish Scene Text Recognition)](https://www.kaggle.com/datasets/serdaryildiz/turkish-scene-text-recognition-dataset)** — Real-world Turkish scene text images  
  2024 · 7,288 real-world text images · 167 MB · OCR & Handwriting Recognition · CC BY-NC 4.0 · Open
- **[T-H-E Dataset](https://github.com/bartosgaye/thedataset)** — Handwritten Turkish, Hungarian and English character images  
  2020-02 · 20,000 Turkish special-character images · 39.7 MB (Turkish subset) · OCR & Handwriting Recognition · Open · [Turkish subset](https://github.com/bartosgaye/thedataset/raw/master/version2.csv)
- **[Turkish Handwritten Sticky Notes OCR Image Dataset](https://www.futurebeeai.com/dataset/ocr-dataset/turkish-sticky-notes-ocr-image-dataset)** — Handwritten Turkish sticky-note images for OCR  
  2,000+ images · OCR & Handwriting Recognition · FutureBeeAI AI Data License Agreement · Paid
- **[Turkish Shopping List OCR Image Dataset](https://www.futurebeeai.com/dataset/ocr-dataset/turkish-shopping-list-ocr-image-dataset)** — Handwritten Turkish shopping-list images for OCR  
  2,000+ images · OCR & Handwriting Recognition · FutureBeeAI AI Data License Agreement · Paid

### Object Detection & Sign Language Recognition

- **[Robot v2 Gerçek Fotoğraf Test Seti](https://huggingface.co/datasets/mvdelibas/robot-v2-gercek-test)** — Wikimedia real-photo robotics test set with Turkish classes  
  2026-11-09 · 421 photos; 606 object instances; 17 classes · 145.7 MB · Object Detection · CC BY-SA 4.0 · Open · [Files](https://huggingface.co/datasets/mvdelibas/robot-v2-gercek-test/tree/main)
- **[Robot v2 OBB](https://huggingface.co/datasets/mvdelibas/robot-v2-obb)** — Synthetic simulated robotics scenes with Turkish OBB classes  
  2026-11-08 · 20,000 simulated images; 134,439 oriented bounding boxes; 23 classes · 1.21 GB · Object Detection · CC0 1.0 · Open · [Files](https://huggingface.co/datasets/mvdelibas/robot-v2-obb/tree/main)
- **[Gökyüzü Uydu İzi OBB](https://huggingface.co/datasets/mvdelibas/gokyuzu-uydu-izi-obb-v1)** — Synthetic satellite trails on SDSS fields, Turkish labels  
  2026-11-08 · 12,000 images; 38,488 oriented bounding boxes; 2 classes · 1.63 GB · Object Detection · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/mvdelibas/gokyuzu-uydu-izi-obb-v1/tree/main)
- **[VDIBench](https://huggingface.co/datasets/VDIBench/VDIBench)** — Synthetic multilingual UI localization visual-defect bounding-box benchmark  
  2026-10-27 · 74 Turkish samples (52 main; 22 stability siblings) · 1.34 GB (all languages) · Object Detection; Benchmarking · CC BY 4.0 · Open · [Files](https://huggingface.co/datasets/VDIBench/VDIBench/tree/main)
- **[OttomanPages (OttomanPageSeg)](https://zenodo.org/records/22756789)** — Historical Ottoman Turkish page text-block layout annotations  
  2026-09-14 · 5,223 page images; 136,055 region bounding boxes · 3.27 GB · Object Detection; OCR & Handwriting Recognition · CC BY 4.0 · Open · [Files](https://zenodo.org/api/records/22756789/files/OttomanPageSegmentation.zip/content)
- **[SignVerse-2M](https://huggingface.co/datasets/SignerX/SignVerse-2M)** — Multilingual DWPose sign language keypoints with subtitle supervision  
  2026-03-24 · 189 videos (Turkish subset) · 599 GB (all languages) · Sign Language Recognition · CC BY-NC 4.0 · Open · [Files](https://huggingface.co/datasets/SignerX/SignVerse-2M/tree/main)
- **[TurkSign446](https://doi.org/10.5281/zenodo.17267293)** — Turkish Sign Language MediaPipe Holistic landmark sequences  
  2025-10-04 · 44,600 videos (446 words) · Sign Language Recognition · CC BY 4.0 · Application Required
- **[COCO-OD-TR-Single-Objects-v2](https://huggingface.co/datasets/ucsahin/COCO-OD-TR-Single-Objects-v2)** — Turkish-labeled COCO object-detection instructions  
  2024-08 · 153,128 Turkish rows · 23.2 GB · Object Detection · Open · [Files](https://huggingface.co/datasets/ucsahin/COCO-OD-TR-Single-Objects-v2/tree/main)
- **[TSL Alphabet Dataset](https://github.com/tugcetemel1/Turkish-Sign-Language-Recognation-using-CNN-with-new-Alphabet-dataset)** — Static Turkish Sign Language alphabet images from volunteers  
  2023 · 27,064 images (22 letters) · 190 MB · Sign Language Recognition · MIT · Open · [Files](https://www.dropbox.com/scl/fi/o8adlrw3jls6bz2sbpczr/TSL-DATASET.zip?rlkey=gpzkccmuzpndty0jgj03xpeuf&st=921j2s0r&dl=0)
- **[AUTSL](https://arxiv.org/abs/2008.00932)** — Isolated Turkish Sign Language RGB-D and skeleton videos  
  2020 · 36,302 videos; 226 signs; 43 signers · Sign Language Recognition · Research use only · Registration Required · [Files](https://chalearnlap.cvc.uab.es/dataset/40/description/)
- **[BosphorusSign22k](https://ogulcanozdemir.github.io/bosphorussign22k/)** — Isolated Turkish Sign Language RGB-D, skeleton, OpenPose videos  
  2020 · 22,542 videos; 744 signs; ~19 hours · Sign Language Recognition · Research use only · Application Required

<sub>[back to contents](#contents)</sub>

## How to read an entry

Each entry names the dataset, linked to its canonical source — an official dataset card, repository, catalog record, or project page — followed by a short description drawn from that source. The line beneath carries the facts in a fixed order: **release date · scale · stored size · task · license · access**, and a link straight to the files where a direct location is known. Structured provenance fields (`origin`, `derivativeOf`, `paperUrl`, and `lastVerified`) are stored in [`datasets.json`](datasets.json), summarized in [`analysis/README.md`](analysis/README.md), and shown on each dataset's detail page rather than on the Markdown rows above.

Access reads as one of five conditions: `Open` means publicly downloadable, `Gated` requires accepting terms, `Registration Required` and `Application Required` mean an account or a signed agreement, and `Paid` means the distributor charges a fee.

For a multilingual dataset the Turkish portion is given wherever it could be isolated: a scale written as `260,000 total; 10,000 Turkish questions` means only the second figure is Turkish. A figure carries a qualifier when it needs one — *(Turkish subset)* is the Turkish portion alone, *(all languages)* covers every language in the release, *(GitHub repo)* is repository size including version history — and a leading `~` means the figure is approximate.

**A fact that could not be verified from an authoritative source is simply absent.** Nothing here is estimated or inferred, so a missing license means the license could not be established — not that the dataset has none.

Two conventions are worth knowing. A license is recorded only when it covers the data itself: where a repository's license turned out to cover its loader code or its documentation rather than the dataset, it was left off. And the date is the earliest verifiable public release of the data: for a dataset first published on Hugging Face, that is when it was published there.

## Contributing

Corrections and additions are welcome — open an issue, or send a pull request if you already have the details.

Authors are welcome to submit their own datasets; please say so in the submission. [METHODOLOGY.md](METHODOLOGY.md) describes what is listed and what is not. To change the catalog, edit `datasets.json` (not `README.md`, `analysis/`, or `assets/` by hand), then run `node scripts/build.mjs` to regenerate `README.md`, `analysis/`, and `assets/` (including task groups, totals, and charts) and `node scripts/check.mjs` to validate your changes; see [CONTRIBUTING.md](.github/CONTRIBUTING.md).

The one rule is that every value must be traceable to an authoritative source: the dataset's own page, its repository, its paper, or the archive that distributes it. An empty field is better than a plausible guess, so leaving one blank is a perfectly good contribution. When adding a dataset, please include the link you checked it against; when correcting one, say what the source states. Reports of dead links, moved datasets, and duplicate entries are as useful as new additions — several entries here were fixed or removed exactly that way.

## Maintainer

Maintained by [@bilalabic](https://github.com/bilalabic) at [Ilynt Labs](https://ilyntlabs.com).

## License

The catalog in this repository (README.md, datasets.json, METHODOLOGY.md, analysis/ and assets/) is licensed under [CC BY 4.0](LICENSE). The code of the searchable site and the scripts (_web/, scripts/ and .github/workflows/) is licensed under [Apache-2.0](LICENSES/Apache-2.0.txt). Each dataset carries its own license, listed above.
