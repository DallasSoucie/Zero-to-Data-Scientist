/* Flow layout: which column (lane) each core node sits in, and what each node builds on.
   Rows are computed from REQ: a node sits one row below its latest prerequisite, so nodes on
   the same row can be learned at the same time. Specialty nodes get their own lane; without a
   REQ entry they build on the previous node in their group. REQ may name nodes from tracks that
   are switched off; those links are simply skipped. */
const LANES = [
  { id: 'math', t: 'Math', ids: ['m-arith', 'm-ratio', 'm-alg1', 'm-poly', 'm-geom', 'm-trig', 'm-func', 'm-precalc', 'calc1', 'calc2', 'calc-mv', 'la1', 'la2', 'numerical', 'discrete', 'optim'] },
  { id: 'stats', t: 'Statistics', ids: ['stats-desc', 'probability', 'distributions', 'sampling', 'hyp-test', 'regression', 'exp-design', 'bayes-intro'] },
  { id: 'code', t: 'Programming', ids: ['computer-basics', 'cli-basics', 'dev-env', 'py-basics', 'py-control', 'py-collections', 'py-functions', 'git-basics', 'github', 'py-files', 'py-oop', 'py-dsa', 'py-env', 'clean-code', 'testing', 'shell-adv'] },
  { id: 'data', t: 'Data & SQL', ids: ['excel-basics', 'excel-analysis', 'sql-concepts', 'sql-select', 'sql-agg', 'numpy', 'pandas-basics', 'pandas-wrangle', 'data-cleaning', 'sql-adv', 'db-design', 'sql-python', 'apis', 'scraping', 'open-data', 'eda', 'etl-elt', 'warehousing', 'orchestration', 'big-data', 'postgres-deep'] },
  { id: 'viz', t: 'Visualization', ids: ['viz-principles', 'mpl-sns', 'interactive-viz', 'reports', 'bi-dashboards'] },
  { id: 'ml', t: 'ML & AI', ids: ['ml-concepts', 'sklearn', 'linear-models', 'trees', 'other-sup', 'clustering', 'dimred', 'anomaly', 'evaluation', 'feat-eng', 'tuning-imb', 'interpret', 'ts-basics', 'nn-basics', 'ethics', 'mlops', 'llm-literacy'] },
  { id: 'web', t: 'Web & Software', ids: ['web-how', 'html-css', 'js-basics', 'fe-dom', 'fe-react', 'fe-dataviz', 'be-apis', 'be-node', 'be-security', 'fullstack-app', 'cloud', 'docker'] },
  { id: 'pro', t: 'Professional & Career', ids: ['learn-to-learn', 'what-is-ds', 'writing', 'problem-solving', 'business-acumen', 'storytelling', 'stakeholders', 'pm-agile', 'documentation', 'domain', 'portfolio', 'brand', 'resume', 'job-search', 'interview-tech', 'interview-beh', 'certs', 'cont-learning'] },
];

const REQ = {
  // p0
  'learn-to-learn': [], 'what-is-ds': ['learn-to-learn'], 'computer-basics': [], 'cli-basics': ['computer-basics'], 'dev-env': ['cli-basics'],
  // p1
  'm-arith': [], 'm-ratio': ['m-arith'], 'm-alg1': ['m-ratio'], 'm-poly': ['m-alg1'],
  'excel-basics': ['computer-basics'], 'excel-analysis': ['excel-basics', 'm-ratio'],
  'py-basics': ['dev-env'], 'py-control': ['py-basics'], 'py-collections': ['py-control'], 'py-functions': ['py-collections'],
  'git-basics': ['cli-basics', 'py-basics'], 'github': ['git-basics'], 'writing': ['what-is-ds'], 'problem-solving': ['py-control'],
  // p2
  'm-geom': ['m-alg1'], 'm-trig': ['m-geom'], 'm-func': ['m-poly'], 'm-precalc': ['m-func'],
  'py-files': ['py-functions'], 'py-oop': ['py-functions'], 'py-dsa': ['py-functions', 'm-alg1'], 'py-env': ['py-files'],
  'sql-concepts': ['excel-analysis'], 'sql-select': ['sql-concepts'], 'sql-agg': ['sql-select'],
  'stats-desc': ['m-ratio', 'excel-analysis'], 'viz-principles': ['stats-desc'],
  'web-how': ['cli-basics'], 'html-css': ['web-how'], 'js-basics': ['html-css', 'py-functions'], 'business-acumen': ['writing'],
  // p3
  'numpy': ['py-collections', 'm-precalc'], 'pandas-basics': ['numpy', 'py-files'], 'pandas-wrangle': ['pandas-basics', 'sql-agg'], 'data-cleaning': ['pandas-wrangle'],
  'mpl-sns': ['pandas-basics', 'viz-principles'], 'interactive-viz': ['mpl-sns'],
  'sql-adv': ['sql-agg'], 'db-design': ['sql-adv'], 'sql-python': ['sql-adv', 'pandas-basics'],
  'apis': ['py-files', 'web-how'], 'scraping': ['apis', 'html-css'], 'open-data': ['apis'],
  'probability': ['stats-desc', 'm-precalc'], 'distributions': ['probability'],
  'eda': ['data-cleaning', 'mpl-sns', 'distributions'], 'reports': ['eda'],
  'fe-dom': ['js-basics'], 'fe-react': ['fe-dom'], 'fe-dataviz': ['fe-react', 'viz-principles'], 'storytelling': ['business-acumen', 'mpl-sns'],
  // p4
  'calc1': ['m-func'], 'calc2': ['calc1'], 'calc-mv': ['calc2'], 'la1': ['m-precalc', 'numpy'], 'la2': ['la1'],
  'sampling': ['distributions'], 'hyp-test': ['sampling'], 'regression': ['hyp-test', 'la1'], 'exp-design': ['hyp-test'], 'bayes-intro': ['hyp-test'],
  'discrete': ['m-precalc'], 'optim': ['calc-mv', 'la1'], 'numerical': ['calc1', 'la1'],
  // p5
  'ml-concepts': ['regression', 'eda'], 'sklearn': ['ml-concepts'], 'linear-models': ['sklearn'], 'trees': ['sklearn'], 'other-sup': ['sklearn'],
  'clustering': ['sklearn'], 'dimred': ['la2', 'sklearn'], 'anomaly': ['clustering'], 'evaluation': ['linear-models', 'trees'],
  'feat-eng': ['evaluation'], 'tuning-imb': ['evaluation'], 'interpret': ['trees'], 'ts-basics': ['evaluation', 'pandas-wrangle'],
  'nn-basics': ['optim', 'linear-models'], 'ethics': ['ml-concepts'],
  // p6
  'clean-code': ['py-env'], 'testing': ['clean-code'], 'shell-adv': ['cli-basics'],
  'etl-elt': ['sql-python', 'data-cleaning'], 'warehousing': ['etl-elt', 'db-design'], 'orchestration': ['etl-elt', 'shell-adv'], 'big-data': ['sql-python'], 'postgres-deep': ['db-design', 'shell-adv'], 'bi-dashboards': ['interactive-viz', 'warehousing'],
  'be-apis': ['sql-python', 'web-how', 'clean-code'], 'be-node': ['js-basics', 'be-apis'], 'be-security': ['be-apis'], 'fullstack-app': ['fe-react', 'be-security'],
  'cloud': ['shell-adv'], 'docker': ['shell-adv'], 'mlops': ['docker', 'be-apis', 'evaluation'], 'llm-literacy': ['nn-basics', 'apis'],
  // p7
  'stakeholders': ['storytelling'], 'pm-agile': ['stakeholders'], 'documentation': ['reports', 'writing'], 'domain': ['what-is-ds'],
  'portfolio': ['documentation', 'github'], 'brand': ['portfolio'], 'resume': ['portfolio'], 'job-search': ['resume', 'brand'],
  'interview-tech': ['sql-adv', 'ml-concepts'], 'interview-beh': ['stakeholders'], 'certs': [], 'cont-learning': ['job-search'],

  // Geospatial
  'geo-intro': ['computer-basics'], 'geo-qgis1': ['geo-intro'],
  'geo-crs': ['m-trig', 'geo-qgis1'], 'geo-vector': ['geo-qgis1'], 'geo-raster': ['geo-qgis1'], 'geo-carto': ['geo-vector', 'viz-principles'], 'geo-data-landscape': ['geo-vector', 'geo-raster'],
  'geo-qgis2': ['geo-crs', 'geo-vector'], 'geo-arcgis': ['geo-qgis2'], 'geopandas': ['pandas-basics', 'geo-crs'], 'geo-rasterpy': ['numpy', 'geo-raster'],
  'geo-gdal': ['geo-crs', 'cli-basics'], 'postgis': ['sql-adv', 'geo-vector'], 'geo-webmap': ['fe-dom', 'geo-carto'], 'geo-geocode': ['apis', 'geopandas'],
  'geo-autocorr': ['geopandas', 'hyp-test'], 'geo-points': ['geo-autocorr'], 'geo-geostat': ['geo-autocorr', 'geo-rasterpy'], 'geo-spreg': ['regression', 'geo-autocorr'],
  'geo-terrain': ['geo-rasterpy'], 'geo-rs': ['geo-rasterpy'], 'geo-rs-class': ['geo-rs', 'trees'], 'geo-gee': ['geo-rs'], 'geo-lidar': ['geo-terrain'],
  'geo-ml': ['geo-rs-class', 'evaluation'], 'geo-network': ['geopandas', 'discrete'], 'geo-mcda': ['geo-network', 'optim'],
  'geo-etl': ['etl-elt', 'geo-gdal'], 'geo-services': ['postgis', 'be-apis'], 'geo-automation': ['geo-arcgis'], 'geo-webapp': ['geo-services', 'fullstack-app', 'geo-webmap'],
  'geo-bigspatial': ['big-data', 'postgis'], 'geo-3d': ['geo-lidar', 'geo-webmap'], 'geo-field': ['geo-arcgis'], 'geo-career': ['portfolio'],
  // Methods
  'dl-train': ['nn-basics'], 'dl-cnn': ['dl-train'], 'dl-seq': ['dl-train'],
  'nlp-classic': ['sklearn'], 'nlp-embed': ['nlp-classic', 'nn-basics'], 'nlp-ie': ['nlp-classic'],
  'cv-basics': ['numpy', 'sklearn'], 'cv-detect': ['cv-basics', 'nn-basics', 'dl-cnn'],
  'rl-found': ['ml-concepts', 'probability'], 'rl-deep': ['rl-found', 'nn-basics'],
  'gen-rag': ['llm-literacy'], 'gen-agents': ['llm-literacy'], 'gen-ft': ['gen-rag'],
  'ts-classic': ['ts-basics'], 'ts-ml': ['ts-classic'], 'ts-anom': ['ts-classic'],
  'ci-found': ['exp-design'], 'ci-methods': ['ci-found', 'regression'], 'ci-ml': ['ci-methods'],
  'bayes-pp': ['bayes-intro'], 'bayes-hier': ['bayes-pp'],
  'net-found': ['discrete', 'sklearn'], 'net-ml': ['net-found', 'nn-basics'],
  'or-lp': ['optim'], 'or-routing': ['or-lp', 'discrete'], 'or-sim': ['distributions'],
  'pres-decision': ['ml-concepts'], 'pres-stoch': ['pres-decision', 'or-lp'],
  'mlops-cicd': ['mlops', 'testing'], 'mlops-serve': ['mlops-cicd'],
  'de-stream': ['big-data'], 'de-lakehouse': ['warehousing'], 'de-gov': ['warehousing'],
  'prod-metrics': ['exp-design'], 'prod-ab': ['prod-metrics'],
  // Industries
  'fin-found': ['m-func'], 'fin-risk': ['fin-found', 'sklearn'], 'fin-quant': ['fin-found', 'ts-basics'],
  'hl-epi': ['stats-desc'], 'hl-clinical': ['hl-epi', 'ml-concepts'],
  'env-data': ['pandas-basics'], 'env-model': ['env-data', 'sklearn'],
  'eng-found': ['m-geom'], 'eng-pdm': ['eng-found', 'ts-basics'], 'eng-infra': ['eng-found', 'ml-concepts'],
  'gov-found': ['open-data'], 'gov-eval': ['gov-found'],
  'crime-found': ['eda'], 'crime-ethics': ['crime-found'],
  'for-found': ['stats-desc'], 'for-analytics': ['for-found'],
  'min-found': ['stats-desc'], 'min-analytics': ['min-found', 'la1'],
  'en-found': ['m-func'], 'en-analytics': ['en-found', 'ts-basics'],
  // Tools
  'etl-pq': ['excel-analysis'], 'etl-fme': ['etl-elt'], 'etl-modern': ['etl-elt', 'etl-pq'],
  'pbi-model': ['excel-analysis', 'sql-agg'], 'pbi-reports': ['pbi-model'],
  'tab-basics': ['viz-principles'], 'tab-adv': ['tab-basics'],
  'cad-basics': ['m-geom'], 'cad-gis': ['cad-basics', 'geo-crs'],
  'c3d-basics': ['cad-basics'],
  // R language
  'r-basics': ['py-functions', 'dev-env'], 'r-tidy': ['r-basics', 'sql-agg'], 'r-ggplot': ['r-tidy', 'viz-principles'], 'r-report': ['r-ggplot'],
  'r-spatial': ['r-tidy', 'geo-crs'], 'r-stats': ['r-tidy', 'regression'], 'r-ml': ['r-stats', 'sklearn'],
  'r-shiny': ['r-report', 'be-apis'], 'r-python': ['r-report', 'sql-python'], 'c3d-adv': ['c3d-basics', 'geo-terrain'],
};
