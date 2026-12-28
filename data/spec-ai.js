/* Standard (core) chips + method specialties. */
SPECS.push(
  { id: 'statds', type: 'core', t: 'Statistical Data Science', c: '#555', d: 'Built into the core: Phase 2 descriptive stats, Phase 3 probability, Phase 4 inference, regression, experiments and Bayesian basics.' },
  { id: 'ml', type: 'core', t: 'Machine Learning', c: '#555', d: 'Built into the core: all of Phase 5.' },
  { id: 'eda', type: 'core', t: 'Exploratory Data Analysis', c: '#555', d: 'Built into the core: Phase 3 EDA, cleaning and visualization.' },
  { id: 'predictive', type: 'core', t: 'Predictive Analytics', c: '#555', d: 'Built into the core: regression, classification, time series basics and evaluation in Phases 4–5.' },
);

const N = (id, t, w, s, st, ch, r) => ({ id, t, w, s, st, ch, r });

SPECS.push({
  id: 'dl', type: 'spec', t: 'Deep Learning', c: '#c2185b', rec: ['cv', 'nlp'],
  d: 'CNNs, sequence models, transformers, training at scale and transfer learning.',
  g: [{ ph: 'p5', after: 'nn-basics', t: 'Deep Learning', n: [
    N('dl-train', 'Training deep networks well', '3 wks', 'Optimisers, initialisation, normalisation, regularisation, learning-rate schedules, mixed precision and GPUs. The craft of making networks train.',
      ['Optimisers: SGD+momentum, Adam/AdamW.', 'Initialisation, batch/layer norm, residual connections.', 'Regularisation: dropout, weight decay, augmentation, early stopping.', 'LR schedules, warmup, LR finder.', 'GPUs (Colab/Kaggle), mixed precision, gradient accumulation.', 'Debugging: overfit one batch, check loss curves.'],
      ['T:Overfit a single batch, then fix generalisation on the full data.', 'P:Reproduce a fast.ai lesson result from scratch in plain PyTorch.', 'T:Explain why residual connections help deep networks train.'],
      ['fastai', 'd2l', 'pytorch-tut', 'ng-dl', ['Karpathy: A Recipe for Training Neural Networks', 'https://karpathy.github.io/2019/04/25/recipe/', F], bk('Deep Learning with PyTorch (Stevens et al.)', 'deep learning with pytorch stevens')]),
    N('dl-cnn', 'Convolutional neural networks', '3 wks', 'Convolutions, pooling, classic architectures (ResNet, EfficientNet) and transfer learning for images and other grid data (including rasters).',
      ['Convolution, stride, padding, receptive field.', 'Architectures: LeNet → VGG → ResNet → EfficientNet/ConvNeXt.', 'Transfer learning and fine-tuning with timm.', 'Data augmentation.', 'Visualising what CNNs learn (Grad-CAM).', 'CNNs on non-image grids (spectrograms, rasters).'],
      ['T:Implement a convolution in NumPy and match PyTorch output.', 'P:Fine-tune a pretrained CNN to classify BC wildlife camera-trap or tree species images.', 'T:Use Grad-CAM to explain a misclassification.'],
      ['fastai', 'd2l', ['CS231n (Stanford, free notes)', 'https://cs231n.github.io/', F], ['timm docs', 'https://huggingface.co/docs/timm/', F], 'ng-dl', 'homl-book']),
    N('dl-seq', 'Sequence models & transformers', '4 wks', 'RNN/LSTM intuition, attention and the transformer architecture behind modern NLP, vision transformers and LLMs.',
      ['RNNs and LSTMs (briefly) and why they struggle.', 'Attention; self-attention; multi-head attention.', 'Transformer encoder/decoder; positional encodings.', 'Build a tiny GPT (Karpathy\'s nanoGPT / Zero to Hero).', 'Pretraining vs fine-tuning; Hugging Face Transformers.', 'Transformers for time series and tabular data (when worth it).'],
      ['T:Implement scaled dot-product attention from scratch.', 'P:Train a character-level transformer on BC Hansard or Canadian literature (public domain) text.', 'T:Explain the transformer block diagram layer by layer.'],
      [['Karpathy: Neural Networks Zero to Hero', 'https://karpathy.ai/zero-to-hero.html', F], ['The Illustrated Transformer', 'https://jalammar.github.io/illustrated-transformer/', F], 'd2l', ['Hugging Face course', 'https://huggingface.co/learn', F], bk('Build a Large Language Model from Scratch (Raschka)', 'build a large language model from scratch raschka'), 'ng-dl']),
  ]}],
  p: {
    m5: [
      [2, 'Image classifier for BC tree species', 'Transfer learning on leaf/bark images (iNaturalist research-grade) for common BC species.', ['inat'], 'forest', 'BC'],
      [3, 'Audio classification of bird calls', 'Spectrogram CNN on BC bird species recordings.', [['xeno-canto bird sounds', 'https://xeno-canto.org/'], 'ebird'], 'env', 'BC'],
      [3, 'Tiny transformer from scratch', 'Character-level transformer trained on public-domain Canadian text; sample outputs and loss curves.', [['Project Gutenberg Canada', 'https://www.gutenberg.ca/']], 'tech', 'CA'],
      [4, 'Portfolio: Wildfire smoke detection from cameras', 'Detect smoke in camera/satellite imagery with a fine-tuned CNN; precision-recall trade-offs for alerts.', ['roboflow', 'copernicus'], 'env', 'BC'],
    ],
    m6: [[3, 'Serve a deep model', 'Export to ONNX, serve with FastAPI and benchmark CPU latency.', ['hf'], 'tech', 'GL']],
    m7: [[5, 'Capstone: Deep learning for forest health', 'Detect beetle-kill or drought stress from aerial/satellite imagery, validated with BC Forest Health aerial overview survey data.', [bcdc('aerial overview survey forest health'), 'copernicus'], 'forest', 'BC']],
  },
});

SPECS.push({
  id: 'nlp', type: 'spec', t: 'Natural Language Processing', c: '#7b1fa2', rec: ['dl', 'genai'],
  d: 'Text processing, classic NLP, embeddings, transformers, information extraction and topic modelling, including bilingual (EN/FR) Canadian text.',
  g: [{ ph: 'p5', t: 'NLP', n: [
    N('nlp-classic', 'Text processing & classic NLP', '2–3 wks', 'Tokenisation, normalisation, bag-of-words, TF-IDF, n-grams, regex and spaCy pipelines. These are still the fastest, cheapest baselines.',
      ['Tokenisation, lemmatisation, stop words.', 'Regex for extraction.', 'Bag-of-words, TF-IDF, n-grams.', 'spaCy: POS tagging, named entity recognition, rule-based matching.', 'Text classification baselines (logistic regression, naive Bayes).', 'French/English bilingual text considerations.'],
      ['T:Build a TF-IDF + logistic regression classifier and report macro-F1.', 'P:Extract locations, organisations and dates from BC government news releases with spaCy.', 'T:Write regex extractors for Canadian postal codes, phone numbers and legal land descriptions.'],
      [['spaCy course (free)', 'https://course.spacy.io/', F], ['Speech and Language Processing (Jurafsky & Martin, free draft)', 'https://web.stanford.edu/~jurafsky/slp3/', F], 'sk-ug', bk('Natural Language Processing with Python', 'natural language processing with python bird'), 'kaggle-learn', yt('nlp tutorial python')]),
    N('nlp-embed', 'Embeddings, transformers & semantic search', '3 wks', 'Word and sentence embeddings, fine-tuning BERT-family models, semantic search and clustering of documents.',
      ['Word2vec/GloVe intuition.', 'Sentence-transformers for embeddings.', 'Fine-tune a BERT-style model for classification (Hugging Face).', 'Semantic search with a vector index (FAISS, pgvector).', 'Topic modelling: LDA vs BERTopic.', 'Evaluation: precision@k, human review.'],
      ['T:Fine-tune DistilBERT on a labelled dataset and beat your TF-IDF baseline.', 'P:Semantic search engine over Hansard or public consultation submissions.', 'P:BERTopic analysis of 311 free-text descriptions or survey comments.'],
      [['Hugging Face NLP/LLM course', 'https://huggingface.co/learn/llm-course', F], ['Sentence-Transformers docs', 'https://www.sbert.net/', F], ['BERTopic docs', 'https://maartengr.github.io/BERTopic/', F], bk('Natural Language Processing with Transformers (Tunstall)', 'natural language processing with transformers tunstall'), ['pgvector', 'https://github.com/pgvector/pgvector', F], 'fastai']),
    N('nlp-ie', 'Information extraction from documents', '2 wks', 'Get structured data from PDFs, scanned forms and reports: OCR, layout parsing, NER and LLM-assisted extraction, plus evaluation.',
      ['PDF text extraction (pdfplumber, PyMuPDF) and tables (camelot).', 'OCR with Tesseract; layout models.', 'Custom NER training with spaCy.', 'LLM-assisted structured extraction with schemas.', 'Human-in-the-loop labelling (Label Studio).', 'Measure field-level accuracy.'],
      ['T:Extract tables from 20 government PDF reports into tidy CSVs.', 'P:Pipeline that extracts permit details or inspection findings from PDFs with ≥90% field accuracy on a test set.', 'T:Compare spaCy custom NER with an LLM extractor on cost and accuracy.'],
      [['pdfplumber', 'https://github.com/jsvine/pdfplumber', F], ['Tesseract OCR docs', 'https://tesseract-ocr.github.io/', F], ['Label Studio', 'https://labelstud.io/', F], ['spaCy training docs', 'https://spacy.io/usage/training', F], 'hf', ud('nlp python')]),
  ]}],
  p: {
    m5: [
      [2, 'Classify 311 requests from text', 'TF-IDF vs DistilBERT routing of Vancouver/Calgary service-request descriptions.', ['van311', cgy('311')], 'gov', 'VAN'],
      [2, 'Sentiment of public consultation feedback', 'Sentiment and topics in a BC/AB engagement report or city survey comments.', [bcdc('engagement'), cgy('survey')], 'gov', 'CA'],
      [3, 'Hansard topic trends', 'BERTopic over federal Hansard (OpenParliament) to track topics such as housing, wildfire and energy over time.', ['openparl'], 'gov', 'CA'],
      [3, 'Bilingual text classification', 'Classify English and French Government of Canada news with one multilingual model.', [cod('news releases')], 'gov', 'CA'],
    ],
    m6: [[3, 'Document extraction service', 'API that takes a PDF report and returns structured JSON with confidence scores.', [['BC Gov publications', 'https://www2.gov.bc.ca/gov/content/governments/organizational-structure']], 'gov', 'BC']],
    m7: [
      [4, 'Portfolio: Mining technical report miner', 'Extract resources, grades and locations from NI 43-101 technical reports into a searchable database.', ['sedar'], 'mining', 'CA'],
      [5, 'Capstone: Semantic search over BC legislation and policy', 'RAG + semantic search over public BC statutes and policy documents, with evaluation and citations.', [['BC Laws', 'https://www.bclaws.gov.bc.ca/']], 'gov', 'BC'],
    ],
  },
});

SPECS.push({
  id: 'cv', type: 'spec', t: 'Computer Vision', c: '#e65100', rec: ['dl', 'geo'],
  d: 'Image classification, object detection, segmentation, video and imagery analytics for industry and the environment.',
  g: [{ ph: 'p5', t: 'Computer Vision', n: [
    N('cv-basics', 'Image processing fundamentals', '2 wks', 'Pixels, colour spaces, filtering, edges, morphology and feature matching with OpenCV and scikit-image: the foundations before deep learning.',
      ['Images as arrays; colour spaces (RGB, HSV).', 'Filtering, blurring, edge detection.', 'Thresholding and morphology.', 'Feature detection/matching (ORB, SIFT).', 'Geometric transforms; homography.', 'scikit-image and OpenCV APIs.'],
      ['T:Segment objects with thresholding + morphology on 10 images.', 'P:Count logs on a truck or trees in an image with classical methods.', 'T:Stitch two overlapping photos with feature matching.'],
      [['OpenCV tutorials', 'https://docs.opencv.org/4.x/d9/df8/tutorial_root.html', F], ['scikit-image user guide', 'https://scikit-image.org/docs/stable/', F], ['Szeliski: Computer Vision (free PDF)', 'https://szeliski.org/Book/', F], ['First Principles of Computer Vision (YouTube)', 'https://www.youtube.com/@firstprinciplesofcomputerv3258', F], ud('opencv python')]),
    N('cv-detect', 'Object detection & segmentation', '3–4 wks', 'Detect and outline objects: YOLO-family detectors, Mask R-CNN, U-Net and Segment Anything, with proper evaluation (mAP, IoU).',
      ['Bounding boxes, anchors, IoU, NMS, mAP.', 'Train a YOLO model on a custom dataset.', 'Semantic vs instance segmentation; U-Net; Mask R-CNN.', 'Segment Anything and promptable segmentation.', 'Label data efficiently (CVAT, Label Studio, Roboflow).', 'Deploy at the edge (ONNX).'],
      ['T:Report mAP@0.5 and mAP@0.5:0.95 for your detector and explain them.', 'P:Detect vehicles or wildlife in BC/AB camera or drone imagery with a fine-tuned YOLO.', 'P:Segment burned area or water bodies in imagery with U-Net.'],
      [['Ultralytics YOLO docs', 'https://docs.ultralytics.com/', F], 'roboflow', ['CVAT annotation tool', 'https://www.cvat.ai/', F], 'samgeo', 'fastai', ['CS231n', 'https://cs231n.github.io/', F]]),
  ]}],
  p: {
    m5: [
      [2, 'Road damage detection', 'Detect potholes/cracks using a public road-damage dataset; discuss a municipal deployment.', ['roboflow'], 'eng', 'GL'],
      [3, 'Wildlife camera-trap detector', 'Detect and classify animals in camera-trap images (e.g. LILA BC datasets).', [['LILA camera trap datasets', 'https://lila.science/datasets']], 'env', 'GL'],
      [3, 'Mine haul-truck counting from video', 'Count vehicles in video with detection + tracking (synthetic or public traffic video).', ['roboflow'], 'mining', 'GL'],
    ],
    m7: [[5, 'Capstone: Infrastructure inspection with drones', 'Detect defects on bridges, culverts or power lines from drone imagery; prioritised inspection report.', ['roboflow', ['OpenDroneMap datasets', 'https://docs.opendronemap.org/']], 'eng', 'BC']],
  },
});

SPECS.push({
  id: 'rl', type: 'spec', t: 'Reinforcement Learning', c: '#5d4037',
  d: 'Agents that learn by trial and error: bandits, MDPs, Q-learning, policy gradients, and RL for operations problems.',
  g: [{ ph: 'p5', t: 'Reinforcement Learning', n: [
    N('rl-found', 'Bandits & MDP foundations', '2–3 wks', 'Multi-armed bandits, Markov decision processes, value functions, dynamic programming and tabular Q-learning.',
      ['Exploration vs exploitation; epsilon-greedy, UCB, Thompson sampling.', 'MDPs: states, actions, rewards, discounting.', 'Value iteration and policy iteration.', 'Monte Carlo and temporal-difference learning.', 'Tabular Q-learning and SARSA.', 'Gymnasium environments.'],
      ['T:Implement Thompson sampling and compare its regret with epsilon-greedy.', 'P:Solve FrozenLake and Taxi with tabular Q-learning.', 'T:Derive the Bellman equation for a small gridworld.'],
      [['Sutton & Barto: Reinforcement Learning (free PDF)', 'http://incompleteideas.net/book/the-book-2nd.html', F], ['David Silver RL lectures', 'https://www.davidsilver.uk/teaching/', F], 'gym', ['Hugging Face Deep RL course', 'https://huggingface.co/learn/deep-rl-course', F], cs('reinforcement learning specialization')]),
    N('rl-deep', 'Deep RL & applied RL', '3 wks', 'DQN, policy gradients, PPO with Stable-Baselines3, and where RL actually works in industry (and where simpler methods are better).',
      ['DQN, experience replay, target networks.', 'Policy gradients, actor-critic, PPO.', 'Stable-Baselines3 training and evaluation.', 'Reward design and safety.', 'Offline RL and simulators.', 'Applied cases: inventory, energy storage dispatch, traffic signals.'],
      ['T:Train PPO on CartPole/LunarLander and plot learning curves over seeds.', 'P:RL agent for battery charge/discharge against AESO pool prices; compare with a rule-based baseline.', 'T:Explain why RL is rarely the first choice for business problems.'],
      [['Stable-Baselines3 docs', 'https://stable-baselines3.readthedocs.io/', F], ['OpenAI Spinning Up', 'https://spinningup.openai.com/', F], 'gym', ['Hugging Face Deep RL course', 'https://huggingface.co/learn/deep-rl-course', F], bk('Grokking Deep Reinforcement Learning', 'grokking deep reinforcement learning')]),
  ]}],
  p: {
    m5: [[2, 'Bandit for A/B allocation', 'Thompson sampling to allocate traffic between variants; regret simulation.', [['Simulated', 'https://gymnasium.farama.org/']], 'retail', 'GL'],
         [3, 'Battery arbitrage agent', 'RL vs LP vs rule-based for battery storage using Alberta pool prices.', ['aeso'], 'energy', 'AB']],
    m7: [[4, 'Portfolio: Traffic signal control simulation', 'RL agent in SUMO controlling an intersection modelled on a Calgary/Edmonton corridor.', [['SUMO traffic simulator', 'https://eclipse.dev/sumo/'], cgy('traffic volumes')], 'transport', 'CGY']],
  },
});

SPECS.push({
  id: 'genai', type: 'spec', t: 'Generative AI / Foundation Models', c: '#283593', rec: ['nlp', 'dl', 'mlops'],
  d: 'Building on LLMs and foundation models: RAG, agents, fine-tuning, evaluation, safety and deployment.',
  g: [{ ph: 'p6', after: 'llm-literacy', t: 'Generative AI', n: [
    N('gen-rag', 'Retrieval-augmented generation (RAG)', '3 wks', 'Ground LLM answers in your documents: chunking, embeddings, vector search, reranking, citations and evaluation.',
      ['Document loading and chunking strategies.', 'Embeddings and vector stores (pgvector, FAISS, Chroma).', 'Hybrid search (BM25 + vectors) and reranking.', 'Prompting with retrieved context; citations.', 'Evaluation: retrieval recall, answer faithfulness, human review.', 'Privacy and data residency for public-sector documents.'],
      ['T:Build a retrieval eval set of 50 questions and measure recall@5.', 'P:RAG assistant over a BC ministry\'s public reports with citations and an eval dashboard.', 'T:Show a hallucination and the change that fixes it.'],
      [['Anthropic docs: build with Claude', 'https://docs.anthropic.com/', F], ['pgvector', 'https://github.com/pgvector/pgvector', F], ['Hugging Face LLM course', 'https://huggingface.co/learn/llm-course', F], bk('AI Engineering (Chip Huyen)', 'ai engineering chip huyen'), ['DeepLearning.AI short courses', 'https://www.deeplearning.ai/short-courses/', F], ['Ragas (RAG evaluation)', 'https://docs.ragas.io/', F]]),
    N('gen-agents', 'Tool use, agents & LLM apps', '2–3 wks', 'LLMs that call tools and APIs: function calling, MCP, multi-step agents, guardrails and cost control.',
      ['Function/tool calling and structured outputs.', 'Model Context Protocol (MCP) servers for data tools.', 'Agent loops: plan, act, observe; when not to use agents.', 'Guardrails: input/output validation, permissions, human approval.', 'Cost/latency tuning: caching, model choice, batching.', 'Logging and tracing LLM apps.'],
      ['T:Build an agent that answers questions by querying a SQL database through a tool, with a read-only user.', 'P:"Ask the open data" assistant that searches the BC Data Catalogue API and summarises datasets.', 'T:Write a threat model for prompt injection in your app.'],
      [['Anthropic docs: tool use', 'https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview', F], ['Model Context Protocol', 'https://modelcontextprotocol.io/', F], ['OWASP Top 10 for LLM applications', 'https://genai.owasp.org/', F], bk('AI Engineering (Chip Huyen)', 'ai engineering chip huyen'), ['DeepLearning.AI short courses', 'https://www.deeplearning.ai/short-courses/', F]]),
    N('gen-ft', 'Fine-tuning, evaluation & responsible GenAI', '3 wks', 'When and how to fine-tune (LoRA), systematic evaluation, and responsible use under Canadian guidance.',
      ['Prompting vs RAG vs fine-tuning: decision guide.', 'Parameter-efficient fine-tuning (LoRA/QLoRA) of small open models.', 'Eval design: golden sets, LLM-as-judge (with checks), regression tests.', 'Bias, toxicity, privacy, copyright considerations.', 'GC Guide on generative AI; Directive on Automated Decision-Making.', 'Run small models locally (Ollama) for sensitive data.'],
      ['T:Fine-tune a small model with LoRA and compare it with a prompted baseline on your eval set.', 'P:Build an evaluation harness with 100 test cases that runs in CI.', 'T:Write an AI use assessment for a public-sector GenAI tool.'],
      [['Hugging Face PEFT docs', 'https://huggingface.co/docs/peft/', F], ['Ollama', 'https://ollama.com/', F], ['GC Guide on the use of generative AI', 'https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/guide-use-generative-ai.html', F], bk('Build a Large Language Model from Scratch (Raschka)', 'build a large language model from scratch raschka'), ['Hugging Face LLM course', 'https://huggingface.co/learn/llm-course', F]]),
  ]}],
  p: {
    m6: [
      [2, 'LLM data-cleaning assistant', 'Use an LLM to standardise messy categories (e.g. business types) with validation against a gold set.', [van('business licences')], 'gov', 'VAN'],
      [3, 'RAG over BC wildfire reports', 'Q&A over BC Wildfire Service and Forest Practices Board reports with citations.', [['Forest Practices Board reports', 'https://www.bcfpb.ca/']], 'forest', 'BC'],
      [3, 'Text-to-SQL for open data', 'Natural-language questions to SQL over a DuckDB copy of Edmonton open data, with accuracy evals.', ['edm'], 'gov', 'EDM'],
    ],
    m7: [
      [4, 'Portfolio: Permit application assistant', 'An assistant that answers zoning/permit questions from Calgary/Edmonton bylaws, with citations and refusal behaviour.', [cgy('land use bylaw'), edm('zoning bylaw')], 'housing', 'AB'],
      [5, 'Capstone: Domain copilot with evals', 'A production-grade LLM app for one industry (health policy, forestry regs, mining reports) with RAG, tools, evals, monitoring and a model card.', ['bcdc', 'sedar'], 'tech', 'CA'],
    ],
  },
});

SPECS.push({
  id: 'ts', type: 'spec', t: 'Time Series Analysis', c: '#00838f', rec: ['energy', 'fin'],
  d: 'Forecasting and temporal modelling: ARIMA/ETS, hierarchical forecasts, ML/DL forecasting, anomaly detection and intervention analysis.',
  g: [{ ph: 'p5', after: 'ts-basics', t: 'Time Series', n: [
    N('ts-classic', 'Statistical forecasting (ETS, ARIMA)', '3 wks', 'Stationarity, differencing, ARIMA/SARIMA, exponential smoothing, prediction intervals and forecast evaluation.',
      ['Stationarity tests and differencing.', 'ACF/PACF identification; ARIMA and SARIMA.', 'ETS models; automatic selection (statsforecast AutoETS/AutoARIMA).', 'Exogenous regressors (ARIMAX, dynamic regression).', 'Prediction intervals.', 'Rolling-origin evaluation; MASE, sMAPE.'],
      ['T:Work through fpp3 chapters 2–9 exercises (Python version).', 'P:Forecast monthly BC tourism or retail sales with ETS vs ARIMA and rolling-origin CV.', 'T:Explain why prediction intervals widen over the horizon.'],
      ['fpp3', 'fpppy', 'statsforecast', 'statsmodels', ['Nixtla tutorials', 'https://nixtlaverse.nixtla.io/', F], bk('Practical Time Series Analysis (Nielsen)', 'practical time series analysis nielsen')]),
    N('ts-ml', 'ML & deep learning forecasting', '3 wks', 'Global models with LightGBM over many series, hierarchical reconciliation, N-BEATS/TFT, and foundation forecasting models.',
      ['Global vs local models; feature engineering with lags/rolling windows.', 'LightGBM forecasting (mlforecast).', 'Hierarchical/grouped forecasts and reconciliation.', 'Neural forecasters (N-BEATS, NHITS, TFT) via neuralforecast.', 'Foundation models for time series (e.g. TimesFM, Chronos): when they help.', 'Probabilistic forecasting and quantile loss.'],
      ['T:Beat seasonal naive with mlforecast on 100+ series.', 'P:Hierarchical forecast of electricity demand by AESO planning area with reconciliation.', 'T:Compare a foundation model with tuned LightGBM honestly.'],
      [bk('Modern Time Series Forecasting with Python', 'modern time series forecasting with python'), ['mlforecast', 'https://nixtlaverse.nixtla.io/mlforecast/', F], ['neuralforecast', 'https://nixtlaverse.nixtla.io/neuralforecast/', F], ['hierarchicalforecast', 'https://nixtlaverse.nixtla.io/hierarchicalforecast/', F], 'fpp3', ['M5 forecasting competition (Kaggle)', 'https://www.kaggle.com/competitions/m5-forecasting-accuracy', F]]),
    N('ts-anom', 'Change points, anomalies & interventions', '2 wks', 'Detect structural breaks and anomalies, and measure the effect of interventions (policy changes, events) on time series.',
      ['Change-point detection (ruptures, PELT).', 'Time-series anomaly detection (STL residuals, Prophet-style, isolation forest on features).', 'Trend tests (Mann-Kendall, Sen\'s slope) for environmental data.', 'Interrupted time series and Bayesian structural time series (CausalImpact).', 'Seasonal adjustment (X-13, STL).', 'Communicating uncertainty.'],
      ['T:Run Mann-Kendall on 50 years of streamflow and interpret it.', 'P:Detect change points in BC overdose deaths or AB electricity prices and link them to events.', 'T:Explain why seasonally adjusted numbers matter for StatCan releases.'],
      [bk('Anomaly Detection for Monitoring', 'anomaly detection time series book'), ['ruptures', 'https://centre-borelli.github.io/ruptures-docs/', F], ['pyMannKendall', 'https://github.com/mmhs013/pyMannKendall', F], ['tfcausalimpact', 'https://github.com/WillianFuks/tfcausalimpact', F], 'fpp3', 'statsmodels']),
  ]}],
  p: {
    m5: [
      [2, 'Streamflow trend analysis', 'Mann-Kendall/Sen\'s slope on long-term WSC gauges across BC/AB.', ['hydat'], 'env', 'BC'],
      [3, 'Hourly electricity demand forecast', 'Probabilistic forecasts for Alberta with weather features and quantile evaluation.', ['aeso', 'climate'], 'energy', 'AB'],
      [3, 'Hospital ED volume forecasting', 'Forecast weekly health service volumes with holidays and smoke/heat events.', ['bccdc', 'hinfobase', 'climate'], 'health', 'BC'],
      [4, 'Portfolio: Retail/tourism demand forecasting', 'Hierarchical forecast of BC tourism or retail sales by region with reconciliation and a dashboard.', [sc('retail trade'), 'bcstats'], 'retail', 'BC'],
    ],
    m7: [[5, 'Capstone: Water supply forecasting', 'Forecast seasonal streamflow from snowpack, climate and indices for a BC basin; produce a water-supply bulletin.', ['hydat', bcdc('snow survey'), 'climate'], 'env', 'BC']],
  },
});

SPECS.push({
  id: 'causal', type: 'spec', t: 'Causal Inference', c: '#ad1457', rec: ['publicsector', 'health'],
  d: 'Estimate the effects of programs and decisions from observational data: DAGs, matching, DiD, IV, RDD, synthetic control, causal ML.',
  g: [{ ph: 'p4', after: 'exp-design', t: 'Causal Inference', n: [
    N('ci-found', 'Causal thinking: potential outcomes & DAGs', '2–3 wks', 'Counterfactuals, confounding, colliders and DAGs: how to decide what to control for.',
      ['Potential outcomes, ATE/ATT, identification.', 'DAGs: confounders, mediators, colliders; backdoor criterion.', 'Selection bias and Simpson\'s paradox revisited.', 'Draw DAGs with DAGitty.', 'Randomised experiments as the gold standard.', 'Write causal assumptions explicitly.'],
      ['T:Identify adjustment sets for 5 DAGs.', 'T:Explain collider bias with a hiring or health example.', 'P:Draw and defend a DAG for "does living near a park improve health?" using BC data you could get.'],
      ['mixtape', ['The Effect (Huntington-Klein, free online)', 'https://theeffectbook.net/', F], ['Causal Inference for the Brave and True (free)', 'https://matheusfacure.github.io/python-causality-handbook/', F], ['DAGitty', 'https://www.dagitty.net/', F], bk('The Book of Why (Pearl)', 'the book of why pearl'), bk('Causal Inference: What If (Hernán & Robins, free PDF)', 'causal inference what if hernan')]),
    N('ci-methods', 'Quasi-experimental methods', '4 wks', 'Matching and weighting, difference-in-differences, regression discontinuity, instrumental variables and synthetic control: the policy evaluation toolkit.',
      ['Propensity scores: matching, IPW, balance checks.', 'Difference-in-differences; parallel trends; staggered adoption.', 'Regression discontinuity (sharp/fuzzy).', 'Instrumental variables.', 'Synthetic control.', 'Sensitivity analysis.'],
      ['T:Replicate a DiD from The Mixtape in Python.', 'P:Evaluate a BC/AB policy (e.g. a speed-limit change or tax change) with DiD or synthetic control.', 'T:Explain when RDD is credible, with an example threshold rule from Canadian policy.'],
      ['mixtape', ['The Effect (free online)', 'https://theeffectbook.net/', F], ['Causal Inference for the Brave and True', 'https://matheusfacure.github.io/python-causality-handbook/', F], ['DoWhy', 'https://www.pywhy.org/dowhy/', F], ['pysyncon (synthetic control)', 'https://github.com/sdfordham/pysyncon', F], bk('Mostly Harmless Econometrics', 'mostly harmless econometrics')]),
    N('ci-ml', 'Causal ML & uplift modelling', '2 wks', 'Heterogeneous treatment effects with double ML, causal forests and meta-learners; uplift models for targeting.',
      ['Double/debiased ML.', 'Meta-learners: S, T, X-learners.', 'Causal forests.', 'Uplift modelling and Qini curves.', 'Validation challenges.', 'Ethical targeting.'],
      ['T:Estimate a CATE with EconML and explain the assumptions.', 'P:Uplift model for which households respond to an energy-efficiency rebate (simulated or public data).', 'T:Explain why you can\'t validate CATE like an ordinary prediction.'],
      [['EconML', 'https://econml.azurewebsites.net/', F], ['DoWhy', 'https://www.pywhy.org/dowhy/', F], ['CausalML', 'https://causalml.readthedocs.io/', F], ['Causal Inference for the Brave and True', 'https://matheusfacure.github.io/python-causality-handbook/', F], bk('Causal Inference in Python (Facure)', 'causal inference in python facure')]),
  ]}],
  p: {
    m4: [
      [3, 'DiD: BC carbon tax and fuel sales', 'Difference-in-differences using BC vs other provinces for fuel sales after 2008.', [sc('fuel sales')], 'energy', 'CA'],
      [3, 'RDD on a school or program threshold', 'Regression discontinuity around an eligibility threshold in public data.', ['statcan', bcdc('school')], 'edu', 'BC'],
      [4, 'Portfolio: Synthetic control of a provincial policy', 'Synthetic control for an Alberta or BC policy with placebo tests and a policy brief.', ['statcan'], 'gov', 'CA'],
    ],
    m7: [[5, 'Capstone: Program evaluation for a municipality', 'End-to-end evaluation of a city program (e.g. bike lanes, safe injection sites, transit changes) with a DAG, quasi-experimental design and sensitivity analysis.', ['van', 'cgy', 'edm', 'census'], 'gov', 'CA']],
  },
});

SPECS.push({
  id: 'bayes', type: 'spec', t: 'Bayesian Data Science', c: '#4e342e', rec: ['causal', 'rlang'],
  d: 'Probabilistic programming, hierarchical models, MCMC diagnostics and Bayesian workflow.',
  g: [{ ph: 'p4', after: 'bayes-intro', t: 'Bayesian Data Science', n: [
    N('bayes-pp', 'Probabilistic programming with PyMC', '3 wks', 'Specify models, sample posteriors with MCMC, diagnose convergence and check models.',
      ['PyMC model syntax; priors and likelihoods.', 'MCMC (NUTS) intuition; chains, R-hat, ESS, divergences.', 'Prior and posterior predictive checks.', 'ArviZ for diagnostics and plots.', 'Bayesian linear and logistic regression.', 'Model comparison (LOO, WAIC).'],
      ['T:Fit a Bayesian regression and pass all diagnostics (R-hat < 1.01, no divergences).', 'P:Bayesian model of wildfire counts per fire centre with posterior predictive checks.', 'T:Explain what a divergence means and how to fix it.'],
      ['rethinking', ['PyMC docs & examples', 'https://www.pymc.io/projects/examples/en/latest/', F], ['ArviZ', 'https://python.arviz.org/', F], ['Bayesian Modeling and Computation in Python (free)', 'https://bayesiancomputationbook.com/', F], bk('Statistical Rethinking (McElreath)', 'statistical rethinking mcelreath'), 'thinkbayes']),
    N('bayes-hier', 'Hierarchical & spatial Bayesian models', '3 wks', 'Partial pooling for groups (schools, hospitals, regions), small-area estimation and spatial CAR/BYM models.',
      ['Hierarchical models and partial pooling.', 'Non-centred parameterisations.', 'Small-area estimation for rates (e.g. health regions).', 'Spatial random effects: CAR/BYM2.', 'Time-varying models (random walks, Gaussian processes).', 'Communicating posteriors to decision-makers.'],
      ['T:Show shrinkage on hospital/region rates with a hierarchical model.', 'P:Small-area estimates of a health indicator across BC local health areas with uncertainty maps.', 'T:Explain partial pooling to a manager.'],
      ['rethinking', ['PyMC examples: hierarchical models', 'https://www.pymc.io/projects/examples/en/latest/', F], 'moraga', ['Bayes Rules! (free)', 'https://www.bayesrulesbook.com/', F], bk('Bayesian Data Analysis (Gelman et al.)', 'bayesian data analysis gelman')]),
  ]}],
  p: {
    m4: [
      [2, 'Bayesian A/B test', 'Beta-binomial A/B analysis with decision rules based on expected loss.', [kag('ab testing')], 'retail', 'GL'],
      [3, 'Hierarchical school results', 'Partial pooling of school-level outcomes across BC districts.', [bcdc('foundation skills assessment')], 'edu', 'BC'],
      [4, 'Portfolio: Small-area health estimates', 'BYM2 spatial model of a BC/AB health indicator with uncertainty maps.', ['bccdc', 'hinfobase'], 'health', 'BC'],
    ],
    m7: [[5, 'Capstone: Bayesian wildlife population model', 'Hierarchical model of species counts from survey data (e.g. eBird/BBS) across BC regions with trend estimates.', ['ebird', 'gbif'], 'env', 'BC']],
  },
});

SPECS.push({
  id: 'network', type: 'spec', t: 'Network Science', c: '#1565c0', rec: ['geo'],
  d: 'Graphs, centrality, communities, diffusion and network ML: transport, supply chains, social and infrastructure networks.',
  g: [{ ph: 'p5', t: 'Network Science', n: [
    N('net-found', 'Network analysis fundamentals', '2–3 wks', 'Graph models, degree distributions, centrality, paths, communities and robustness with NetworkX/igraph.',
      ['Graph types: directed, weighted, bipartite, multilayer.', 'Degree distributions; random, small-world and scale-free models.', 'Centrality: degree, betweenness, closeness, eigenvector, PageRank.', 'Community detection (Louvain/Leiden).', 'Robustness and cascading failures.', 'Visualise with Gephi.'],
      ['T:Compute and explain 4 centralities on a small graph by hand and in NetworkX.', 'P:Analyse the TransLink/ETS transit network: most critical stops by betweenness and robustness to closures.', 'T:Detect communities in a co-authorship or email network (SNAP).'],
      [['Network Science (Barabási, free)', 'http://networksciencebook.com/', F], ['NetworkX tutorial', 'https://networkx.org/documentation/stable/tutorial.html', F], ['Networks, Crowds, and Markets (free)', 'https://www.cs.cornell.edu/home/kleinber/networks-book/', F], ['Gephi', 'https://gephi.org/', F], bk('Networks (Newman)', 'networks newman oxford')]),
    N('net-ml', 'Graph machine learning', '2–3 wks', 'Node embeddings, link prediction and graph neural networks (PyTorch Geometric).',
      ['Node features from network structure.', 'Node2vec embeddings.', 'Link prediction.', 'Graph neural networks (GCN, GraphSAGE) in PyTorch Geometric.', 'Knowledge graphs (intro).', 'Fraud and supply-chain applications.'],
      ['T:Train a GCN for node classification on Cora and explain message passing.', 'P:Link prediction on a supply-chain or trade network (StatCan trade data).', 'T:Compare node2vec + logistic regression with a GNN.'],
      [['PyTorch Geometric', 'https://pytorch-geometric.readthedocs.io/', F], ['Stanford CS224W (free)', 'https://web.stanford.edu/class/cs224w/', F], 'snap', bk('Graph Representation Learning (Hamilton)', 'graph representation learning hamilton'), ['NetworkX', 'https://networkx.org/', F]]),
  ]}],
  p: {
    m5: [
      [2, 'BC ferry & road network resilience', 'Model BC road + ferry network; find bridges/links whose loss isolates communities (e.g. 2021 atmospheric river).', ['geofabrik', bcdc('digital road atlas')], 'transport', 'BC'],
      [3, 'Interprovincial trade network', 'Network of interprovincial/international trade flows; centrality of BC/AB sectors.', [sc('interprovincial trade')], 'fin', 'CA'],
      [3, 'Power grid network analysis', 'Analyse a public transmission network graph for vulnerability.', [['Open Infrastructure Map / OSM power lines', 'https://openinframap.org/'], 'geofabrik_ab'], 'util', 'AB'],
    ],
    m7: [[4, 'Portfolio: Emergency evacuation routing', 'Network model of evacuation for a BC/AB wildfire-threatened town with bottleneck analysis.', ['geofabrik', bcdc('evacuation')], 'gov', 'BC']],
  },
});

SPECS.push({
  id: 'or', type: 'spec', t: 'Optimization / Operations Research', c: '#827717', rec: ['prescriptive'],
  d: 'Linear, integer and network optimisation, scheduling, routing, simulation and queueing.',
  g: [{ ph: 'p4', after: 'optim', t: 'Operations Research', n: [
    N('or-lp', 'Linear & integer programming', '3 wks', 'Model real decisions as LP/MIP: production, staffing, routing, siting. Use OR-Tools, PuLP and Pyomo.',
      ['Formulate: decision variables, objective, constraints.', 'LP duality and shadow prices (what-if analysis).', 'Integer and binary variables; big-M constraints.', 'Solvers: HiGHS, CBC, OR-Tools, Gurobi (academic/free trials).', 'Modelling languages: PuLP, Pyomo.', 'Sensitivity analysis and communicating solutions.'],
      ['T:Formulate 5 word problems as LP/MIP and solve them.', 'P:Schedule nurses or bylaw officers across shifts with fairness constraints.', 'T:Interpret shadow prices for a resource-allocation problem.'],
      [['Google OR-Tools guides', 'https://developers.google.com/optimization', F], ['Pyomo docs', 'https://pyomo.readthedocs.io/', F], ['PuLP docs', 'https://coin-or.github.io/pulp/', F], ['MIT 15.053 Optimization Methods', 'https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/', F], bk('Model Building in Mathematical Programming (Williams)', 'model building in mathematical programming williams')]),
    N('or-routing', 'Routing, scheduling & network flows', '2–3 wks', 'Vehicle routing, shortest paths, max-flow/min-cost flow, job-shop scheduling, and the heuristics used when exact methods are too slow.',
      ['Shortest path and min-cost flow.', 'Vehicle routing problem (VRP) with time windows (OR-Tools).', 'Scheduling and constraint programming (CP-SAT).', 'Heuristics and metaheuristics (greedy, local search, simulated annealing).', 'Use real road travel times (OSRM/OSMnx).', 'Quality of solutions vs runtime.'],
      ['T:Solve a 20-stop VRP with time windows and capacity.', 'P:Optimise snow-plow or garbage-collection routes for a PG/Edmonton neighbourhood.', 'T:Compare an exact MIP with a heuristic on time and quality.'],
      [['OR-Tools routing', 'https://developers.google.com/optimization/routing', F], ['OR-Tools CP-SAT', 'https://developers.google.com/optimization/cp', F], 'osmnx', ['OSRM', 'https://project-osrm.org/', F], bk('Introduction to Operations Research (Hillier & Lieberman)', 'introduction to operations research hillier')]),
    N('or-sim', 'Simulation & queueing', '2 wks', 'Discrete-event simulation (SimPy), Monte Carlo and queueing theory for service systems such as EDs, call centres and permit offices.',
      ['Queueing basics: arrival/service rates, M/M/c, Little\'s law.', 'Monte Carlo simulation for risk.', 'Discrete-event simulation with SimPy.', 'Validate simulations against reality.', 'Scenario analysis and variance reduction.', 'Combine simulation and optimisation.'],
      ['T:Compute expected wait for an M/M/c queue and confirm it with SimPy.', 'P:Simulate an emergency department or 911 call centre staffing scenarios.', 'T:Explain Little\'s law with a permit-office example.'],
      [['SimPy docs', 'https://simpy.readthedocs.io/', F], ['MIT 6.262 Discrete Stochastic Processes', 'https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/', F], bk('Simulation Modeling and Analysis (Law)', 'simulation modeling and analysis law'), 'scipy-stats', yt('discrete event simulation simpy')]),
  ]}],
  p: {
    m4: [
      [2, 'Diet / blending LP', 'Classic blending LP adapted to animal feed or concrete mix with Canadian prices.', [sc('farm product prices')], 'ag', 'CA'],
      [3, 'Ambulance or fire station coverage', 'Maximal covering model for station locations with travel times.', [edm('fire stations'), 'geofabrik_ab'], 'health', 'EDM'],
      [3, 'Harvest scheduling model', 'Multi-period forest harvest scheduling MIP with even-flow and adjacency constraints.', ['vri'], 'forest', 'BC'],
      [3, 'ED queue simulation', 'SimPy model of an emergency department with triage and staffing scenarios.', ['cihi'], 'health', 'CA'],
    ],
    m6: [[4, 'Portfolio: Route optimisation service', 'API that returns optimised routes for a fleet given stops and time windows; real road network.', ['geofabrik'], 'transport', 'BC']],
    m7: [[5, 'Capstone: Mine production scheduling', 'Block-sequencing/production scheduling optimisation for an open-pit mine (public/synthetic block model) with NPV analysis.', [['MineLib open-pit datasets', 'https://mansci-web.uai.cl/minelib/']], 'mining', 'GL']],
  },
});

SPECS.push({
  id: 'prescriptive', type: 'spec', t: 'Prescriptive Analytics', c: '#9e9d24', rec: ['or'],
  d: 'Turn predictions into recommended decisions: decision analysis, optimisation under uncertainty, what-if tools.',
  g: [{ ph: 'p5', t: 'Prescriptive Analytics', n: [
    N('pres-decision', 'Decision analysis & decision science', '2 wks', 'Frame decisions: alternatives, outcomes, utilities, decision trees, value of information and risk attitudes.',
      ['Decision framing: objectives, alternatives, uncertainties.', 'Decision trees and expected value.', 'Utility and risk aversion.', 'Value of information.', 'Sensitivity (tornado) analysis.', 'Cognitive biases in decisions.'],
      ['T:Build a decision tree for a wildfire-response or capital-investment choice and compute EVPI.', 'P:Tornado-chart sensitivity analysis of a municipal investment decision.', 'T:Explain the value of perfect information with an example.'],
      [bk('Smart Choices (Hammond, Keeney, Raiffa)', 'smart choices hammond keeney raiffa'), bk('Thinking in Bets (Duke)', 'thinking in bets annie duke'), ['MIT OpenCourseWare: decision analysis courses', 'https://ocw.mit.edu/search/?q=decision+analysis', F], cs('decision analysis'), yt('decision tree analysis expected value')]),
    N('pres-stoch', 'Optimisation under uncertainty & predict-then-optimise', '3 wks', 'Stochastic programming, robust optimisation, Monte Carlo what-ifs, and feeding ML predictions into optimisation models.',
      ['Scenario-based stochastic programming.', 'Robust optimisation basics.', 'Predict-then-optimise pipelines; forecast errors\' impact on decisions.', 'Inventory models (newsvendor) with forecasts.', 'Simulation-optimisation.', 'Build interactive what-if tools (Streamlit).'],
      ['T:Solve a newsvendor problem with a forecast distribution.', 'P:Predict-then-optimise: forecast demand and optimise staffing for a service (311, ED, transit).', 'T:Compare deterministic vs stochastic solutions on out-of-sample scenarios.'],
      [['Pyomo docs', 'https://pyomo.readthedocs.io/', F], ['Google OR-Tools', 'https://developers.google.com/optimization', F], bk('Introduction to Stochastic Programming (Birge & Louveaux)', 'introduction to stochastic programming birge'), 'streamlit', 'fpp3']),
  ]}],
  p: {
    m5: [
      [3, 'Inventory optimisation with forecasts', 'Newsvendor/inventory policy for a retailer or hospital supplies using ML forecasts.', [kag('store item demand')], 'retail', 'GL'],
      [3, 'Crew staffing what-if tool', 'Streamlit app: forecast service demand and recommend crew levels with cost trade-offs.', [cgy('311'), edm('311')], 'gov', 'AB'],
    ],
    m7: [[5, 'Capstone: Wildfire resource pre-positioning', 'Predict fire occurrence by zone and optimise crew/aircraft pre-positioning under uncertainty.', [bcdc('fire incident locations historical'), 'cwfis'], 'env', 'BC']],
  },
});

SPECS.push({
  id: 'mlops', type: 'spec', t: 'MLOps / ML Engineering', c: '#37474f', rec: ['dataeng'],
  d: 'Production ML in depth: feature stores, CI/CD for models, scalable serving, monitoring and governance.',
  g: [{ ph: 'p6', after: 'mlops', t: 'MLOps Deep Dive', n: [
    N('mlops-cicd', 'CI/CD, testing & reproducibility for ML', '2–3 wks', 'Automate training and deployment: data and model versioning (DVC), pipelines, model tests, containers and GitHub Actions.',
      ['Data/model versioning with DVC.', 'Training pipelines (DVC pipelines, Prefect, Kubeflow concepts).', 'Model tests: invariance, directional, minimum functionality.', 'CI/CD: train → evaluate → gate → deploy.', 'Reproducible environments and seeds.', 'Model registries and approvals.'],
      ['T:Reproduce a model exactly from a git tag + DVC data version.', 'P:GitHub Actions pipeline that retrains, evaluates and only deploys if the new model beats the current one.', 'T:Write 5 behavioural tests for an NLP or tabular model.'],
      [['DVC docs', 'https://dvc.org/doc', F], 'madewithml', 'mlflow', 'gh-actions', bk('Designing Machine Learning Systems (Huyen)', 'designing machine learning systems huyen'), ['MLOps Zoomcamp', 'https://github.com/DataTalksClub/mlops-zoomcamp', F]]),
    N('mlops-serve', 'Serving, scaling & monitoring', '3 wks', 'Batch vs online serving, feature stores, Kubernetes basics, latency/cost optimisation, drift monitoring and incident response.',
      ['Batch scoring jobs vs online APIs vs streaming.', 'Feature stores (Feast) and training/serving skew.', 'Kubernetes basics; managed ML platforms (Azure ML, SageMaker, Vertex).', 'Optimise inference: ONNX, quantisation, batching.', 'Monitoring: data quality, drift, performance; alerting.', 'Governance: model inventory, audit trails, AIA documentation.'],
      ['T:Explain training/serving skew and how a feature store prevents it.', 'P:Deploy a model on a managed platform or Kubernetes with autoscaling and a drift dashboard.', 'T:Write an incident runbook for a model producing bad predictions.'],
      [['Feast docs', 'https://docs.feast.dev/', F], ['Evidently AI', 'https://www.evidentlyai.com/', F], ['Kubernetes basics tutorial', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', F], ['Azure Machine Learning docs', 'https://learn.microsoft.com/en-us/azure/machine-learning/', F], bk('Machine Learning Design Patterns', 'machine learning design patterns lakshmanan'), 'madewithml']),
  ]}],
  p: {
    m6: [
      [3, 'DVC + MLflow reproducible project', 'Fully reproducible training pipeline with versioned data, tracked experiments and a registry.', ['aeso'], 'energy', 'AB'],
      [4, 'Portfolio: Monitored prediction service', 'Model API with CI/CD, canary deploy, drift monitoring and an incident runbook.', [edm('property assessment')], 'housing', 'EDM'],
    ],
    m7: [[5, 'Capstone: ML platform for a public dataset stream', 'Daily-retrained model on a live public feed (weather, air quality, transit) with full MLOps lifecycle.', ['msc_api', bcdc('air quality')], 'env', 'CA']],
  },
});

SPECS.push({
  id: 'dataeng', type: 'spec', t: 'Data Engineering (advanced)', c: '#00695c', rec: ['etl', 'mlops'],
  d: 'Streaming, lakehouses, data platforms, data governance and performance at scale.',
  g: [{ ph: 'p6', after: 'big-data', t: 'Data Engineering Deep Dive', n: [
    N('de-stream', 'Streaming data', '2–3 wks', 'Event streams with Kafka/Redpanda, stream processing, CDC and real-time analytics.',
      ['Events, topics, partitions, consumer groups.', 'Run Kafka/Redpanda locally with Docker.', 'Produce/consume in Python.', 'Stream processing (Flink/Spark Structured Streaming/ksqlDB concepts).', 'Change data capture with Debezium.', 'Exactly-once and ordering trade-offs.'],
      ['T:Build a producer/consumer pair and show consumer-group rebalancing.', 'P:Stream simulated sensor data → Kafka → DuckDB/Postgres → live dashboard.', 'T:Explain at-least-once vs exactly-once delivery.'],
      [['Kafka quickstart', 'https://kafka.apache.org/quickstart', F], ['Redpanda University', 'https://university.redpanda.com/', F], ['Debezium docs', 'https://debezium.io/documentation/', F], 'ddia', 'de-zoomcamp']),
    N('de-lakehouse', 'Lakehouse & data platforms', '2–3 wks', 'Delta Lake / Iceberg, Databricks, Snowflake and Microsoft Fabric (big in BC/AB public sector), plus medallion architecture.',
      ['Data lake vs warehouse vs lakehouse.', 'Table formats: Delta Lake, Apache Iceberg.', 'Medallion (bronze/silver/gold) architecture.', 'Microsoft Fabric / Databricks / Snowflake tour (free trials).', 'Cost and performance tuning.', 'Access control and governance (Unity Catalog, Purview).'],
      ['T:Explain time travel and ACID in Delta/Iceberg tables.', 'P:Build a medallion pipeline in Fabric or Databricks Community Edition on BC/AB open data.', 'T:Pass DP-600 (Fabric) or Databricks associate practice exams.'],
      [['Delta Lake docs', 'https://docs.delta.io/', F], ['Apache Iceberg docs', 'https://iceberg.apache.org/docs/latest/', F], ['Microsoft Fabric Analytics Engineer (DP-600)', 'https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/', P], ['Databricks free edition', 'https://www.databricks.com/learn/free-edition', F], 'fde']),
    N('de-gov', 'Data governance, quality & catalogues', '2 wks', 'Metadata, lineage, data catalogues, master data, data quality SLAs, and the policy side (DAMA-DMBOK, Canadian public-sector standards).',
      ['Data governance roles: owner, steward, custodian.', 'Metadata and catalogues (DataHub, OpenMetadata, Purview).', 'Lineage and impact analysis.', 'Data quality dimensions and SLAs/contracts.', 'Records management and retention in BC/AB government.', 'DAMA-DMBOK overview.'],
      ['T:Define 6 data quality dimensions with examples.', 'P:Stand up OpenMetadata/DataHub over your warehouse with lineage and owners.', 'T:Write a data contract for an upstream source.'],
      [bk('DAMA-DMBOK', 'dama dmbok'), ['OpenMetadata', 'https://open-metadata.org/', F], ['DataHub', 'https://datahubproject.io/', F], ['BC government data management (Data Management)', 'https://www2.gov.bc.ca/gov/content/data/about-data-management', F], 'gx']),
  ]}],
  p: {
    m6: [
      [3, 'Real-time transit feed pipeline', 'Ingest GTFS-realtime vehicle positions into a stream and compute on-time performance live.', ['translink', edm('ETS GTFS realtime')], 'transport', 'VAN'],
      [4, 'Portfolio: Lakehouse for BC open data', 'Medallion lakehouse (Delta/Iceberg) with dbt, tests, catalogue and BI layer on 5+ BC datasets.', ['bcdc', 'bcdata'], 'gov', 'BC'],
    ],
    m7: [[5, 'Capstone: Municipal data platform', 'Design and build a small-city data platform (ingestion, lakehouse, governance, BI, ML) with documentation for a PG-sized municipality.', ['pg', 'kam', 'kel'], 'gov', 'PG']],
  },
});

SPECS.push({
  id: 'product', type: 'spec', t: 'Experimentation & Product Analytics', c: '#6a1b9a',
  d: 'Metrics, A/B testing at scale, funnels, retention and growth analytics for tech, retail and digital government services.',
  g: [{ ph: 'p4', after: 'exp-design', t: 'Experimentation', n: [
    N('prod-metrics', 'Product metrics & analytics', '2 wks', 'North-star metrics, funnels, cohorts, retention and segmentation for digital products and services (including digital government services).',
      ['Metric design: north-star, input, guardrail metrics.', 'Funnels and conversion.', 'Cohort retention and churn.', 'Event data models (tracking plans).', 'Product analytics tools (GA4, Amplitude, PostHog).', 'Metric pitfalls: Goodhart\'s law, ratio metrics.'],
      ['T:Define a metric tree for an online permit-application service.', 'P:Cohort retention analysis on a public e-commerce event dataset.', 'T:Write a tracking plan for a feature.'],
      [['Lenny\'s Newsletter (product metrics)', 'https://www.lennysnewsletter.com/', M], ['PostHog docs', 'https://posthog.com/docs', F], bk('Lean Analytics', 'lean analytics croll'), ['Kaggle: e-commerce event datasets', 'https://www.kaggle.com/datasets?search=ecommerce+events', F], ['Canadian Digital Service blog', 'https://digital.canada.ca/', F]]),
    N('prod-ab', 'A/B testing at scale', '2–3 wks', 'Variance reduction (CUPED), sequential testing, multiple metrics, network effects and experimentation platforms.',
      ['Randomisation units and sample ratio mismatch.', 'CUPED and stratification.', 'Sequential testing and always-valid inference.', 'Multiple metrics and guardrails.', 'Interference and switchback designs.', 'Building an experimentation culture.'],
      ['T:Detect a sample ratio mismatch in a simulated experiment.', 'P:Implement CUPED and show the variance reduction on real or simulated data.', 'T:Explain why peeking inflates false positives and how sequential tests fix it.'],
      [bk('Trustworthy Online Controlled Experiments (Kohavi)', 'trustworthy online controlled experiments'), ['Evan Miller A/B tools', 'https://www.evanmiller.org/ab-testing/', F], ['GrowthBook docs', 'https://docs.growthbook.io/', F], ['Statsig experimentation guides', 'https://docs.statsig.com/', F], 'statquest']),
  ]}],
  p: {
    m4: [
      [2, 'Funnel analysis', 'Funnel drop-off analysis on a public clickstream dataset.', [kag('clickstream')], 'retail', 'GL'],
      [3, 'Experiment analysis report', 'Full A/B analysis with SRM check, CUPED, guardrails and a decision memo.', [kag('ab testing')], 'tech', 'GL'],
    ],
    m7: [[4, 'Portfolio: Digital service analytics', 'Metrics framework + dashboard + experiment plan for a (real or mock) BC/AB online government service.', ['bcdc'], 'gov', 'BC']],
  },
});
