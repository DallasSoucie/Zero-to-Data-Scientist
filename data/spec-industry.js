/* Industry focus tracks: domain knowledge + industry methods + projects. */
SPECS.push({
  id: 'fin', type: 'ind', t: 'Financial Data Science', c: '#1b5e20',
  d: 'Banking, credit risk, fraud, markets, insurance and public finance in Canada (big employers in Toronto/Vancouver/Calgary, credit unions, insurers, Crown corps).',
  g: [{ ph: 'p4', t: 'Finance: Foundations', n: [
    N('fin-found', 'Finance & accounting foundations', '3 wks', 'Time value of money, financial statements, returns and risk, and how Canadian banks, credit unions, insurers and governments use data.',
      ['Time value of money, NPV, IRR, discounting.', 'Read income statements, balance sheets and cash flow statements.', 'Returns, volatility, correlation, diversification.', 'Canadian financial system: Big Six banks, credit unions (Vancity, Coast Capital, Servus, ATB), OSFI, BoC.', 'Key regulation: OSFI guidelines (e.g. E-23 model risk), FINTRAC AML basics.', 'Public finance: budgets, debt, municipal finance.'],
      ['T:Compute NPV/IRR for 5 cash-flow scenarios in Python and Excel.', 'P:Analyse 5 years of a TSX-listed BC/AB company\'s financial statements with ratios and charts.', 'T:Explain what OSFI E-23 means for data scientists building models at banks.'],
      [['Corporate Finance Institute free courses', 'https://corporatefinanceinstitute.com/collections/free-courses/', F], kh('Finance & capital markets', 'economics-finance-domain/core-finance'), ['OSFI guidelines', 'https://www.osfi-bsif.gc.ca/en/guidance', F], ['Bank of Canada education', 'https://www.bankofcanada.ca/', F], bk('A Random Walk Down Wall Street', 'random walk down wall street'), cs('financial markets yale')]),
  ]}, { ph: 'p5', t: 'Finance: Methods', n: [
    N('fin-risk', 'Credit risk, fraud & AML analytics', '3 wks', 'PD/LGD/EAD credit models, scorecards, fraud and anti-money-laundering detection, model risk management.',
      ['Credit scorecards: WoE, IV, logistic regression.', 'PD, LGD, EAD and expected loss; IFRS 9 basics.', 'Fraud detection: imbalance, graph features, real-time constraints.', 'AML: transaction monitoring, typologies, FINTRAC reporting.', 'Model validation and explainability requirements.', 'Fairness in lending.'],
      ['T:Build a WoE/IV scorecard and convert it to points.', 'P:Credit default model with calibration, fairness checks and a model-validation report.', 'T:Describe 3 money-laundering typologies and the data signals for each.'],
      [['OptBinning (scorecards)', 'https://pypi.org/project/optbinning/', F], ['FINTRAC guidance', 'https://fintrac-canafe.canada.ca/guidance-directives/guidance-directives-eng', F], bk('Credit Risk Analytics (Baesens)', 'credit risk analytics baesens'), bk('Fraud Analytics (Baesens)', 'fraud analytics using descriptive predictive social network'), 'iml', ['Kaggle: credit risk datasets', 'https://www.kaggle.com/datasets?search=credit+risk', F]]),
    N('fin-quant', 'Markets, portfolios & financial time series', '3 wks', 'Returns modelling, volatility (GARCH), portfolio optimisation, backtesting, and avoiding look-ahead bias. Educational only, not investment advice.',
      ['Returns, log returns, fat tails.', 'Volatility modelling (GARCH).', 'Mean-variance portfolio optimisation; risk parity.', 'Backtesting pitfalls: look-ahead, survivorship, overfitting.', 'Factor models (intro).', 'Macro data: BoC rates, CPI, FX.'],
      ['T:Fit a GARCH(1,1) to an index series and interpret it.', 'P:Backtest a simple strategy honestly (walk-forward) and write up why it probably won\'t work live.', 'T:Explain survivorship bias with an example.'],
      [['arch package (GARCH)', 'https://arch.readthedocs.io/', F], ['QuantEcon lectures', 'https://quantecon.org/lectures/', F], bk('Advances in Financial Machine Learning (López de Prado)', 'advances in financial machine learning'), ['Bank of Canada Valet API', 'https://www.bankofcanada.ca/valet/docs', F], 'fpp3']),
  ]}],
  p: {
    m2: [[1, 'Canadian rates dashboard', 'Bank of Canada policy rate, prime, mortgage rates and CPI in one SQL + chart workbook.', ['boc', 'statcan'], 'fin', 'CA']],
    m3: [[2, 'Credit union / bank branch geography', 'Map and analyse bank and credit-union branch closures vs community demographics in BC/AB.', ['census', 'overpass'], 'fin', 'CA']],
    m4: [[3, 'Municipal finance comparison', 'Compare BC municipalities\' revenues, expenses and debt per capita from Local Government Statistics.', [['BC Local Government Statistics', 'https://www2.gov.bc.ca/gov/content/governments/local-governments/facts-framework/statistics']], 'fin', 'BC']],
    m5: [[3, 'Credit scorecard', 'WoE/IV scorecard with points scaling and validation report.', [['UCI German Credit', 'https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data']], 'fin', 'GL'],
         [3, 'Insurance claims severity', 'Tweedie/GLM claim severity model on a public insurance dataset.', [kag('insurance claims')], 'fin', 'GL']],
    m6: [[4, 'Portfolio: Transaction fraud scoring API', 'Real-time fraud model with feature pipeline, API and monitoring.', [kag('credit card fraud')], 'fin', 'GL']],
    m7: [[5, 'Capstone: Housing affordability & mortgage stress model', 'Model household mortgage stress across BC/AB cities under rate scenarios using census, CMHC and BoC data.', ['cmhc', 'boc', 'census'], 'fin', 'CA']],
  },
});

SPECS.push({
  id: 'health', type: 'ind', t: 'Healthcare / Biomedical Data Science', c: '#c62828', rec: ['causal', 'bayes', 'rlang'],
  d: 'Health services, population/public health, epidemiology, clinical data and biomedical analytics (Northern Health, VCH, Island Health, Fraser Health, Interior Health, PHSA, AHS).',
  g: [{ ph: 'p4', t: 'Health: Foundations', n: [
    N('hl-epi', 'Epidemiology & public health data', '3 wks', 'Rates, standardisation, study designs, measures of association, surveillance, and the Canadian health data landscape.',
      ['Incidence, prevalence, crude vs age-standardised rates.', 'Study designs: cohort, case-control, cross-sectional, RCT.', 'Measures: RR, OR, RD, NNT; confounding and bias.', 'Surveillance systems and outbreak detection.', 'Canadian health data: CIHI, StatCan CCHS, BCCDC, Health Infobase, PopData BC.', 'Social determinants of health; Indigenous health data governance (OCAP®, FNHA).'],
      ['T:Age-standardise mortality rates for 2 BC health authorities by hand and in Python.', 'P:Surveillance dashboard for a notifiable disease using BCCDC/PHAC data.', 'T:Explain the difference between RR and OR and when each is used.'],
      [['CDC Principles of Epidemiology (free)', 'https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section1.html', F], cs('epidemiology'), ['CIHI data & standards', 'https://www.cihi.ca/en', F], ['PopData BC', 'https://www.popdata.bc.ca/', F], ['First Nations Health Authority', 'https://www.fnha.ca/', F], bk('Epidemiology: Beyond the Basics (Szklo & Nieto)', 'epidemiology beyond the basics')]),
  ]}, { ph: 'p5', t: 'Health: Methods', n: [
    N('hl-clinical', 'Clinical & health-services data', '3 wks', 'EHR/administrative data, coding systems (ICD-10-CA, CCI), survival analysis, risk adjustment, and privacy-preserving analytics.',
      ['Administrative data: discharge abstracts, physician billing, PharmaNet concepts.', 'Coding systems: ICD-10-CA, CCI, SNOMED CT, LOINC.', 'Survival analysis: Kaplan-Meier, Cox models (lifelines).', 'Risk adjustment and comparing providers fairly.', 'Privacy: de-identification, BC FIPPA/E-Health Act, secure research environments.', 'FHIR/HL7 data standards (intro).'],
      ['T:Fit Kaplan-Meier curves and a Cox model with lifelines; interpret hazard ratios.', 'P:Readmission risk model with risk adjustment and a fairness audit on a public dataset (MIMIC demo or UCI diabetes).', 'T:Explain small-cell suppression and why counts under 5 are hidden.'],
      [['lifelines (survival analysis)', 'https://lifelines.readthedocs.io/', F], ['PhysioNet / MIMIC', 'https://physionet.org/', F], ['HL7 FHIR overview', 'https://www.hl7.org/fhir/overview.html', F], ['CIHI ICD-10-CA/CCI', 'https://www.cihi.ca/en/submit-data-and-view-standards/codes-and-classifications', F], 'tcps2', bk('Health Analytics (Strome)', 'healthcare analytics strome')]),
  ]}],
  p: {
    m3: [[2, 'Health authority profiles', 'Compare BC health authorities on key indicators with maps and charts.', ['bccdc', 'cihi'], 'health', 'BC']],
    m4: [[3, 'Age-standardised mortality comparison', 'Direct standardisation across BC/AB regions with CIs.', ['statcan', 'hinfobase'], 'health', 'CA'],
         [3, 'Survival analysis of a public cohort', 'Kaplan-Meier and Cox models on a public clinical dataset.', ['physionet', ['UCI heart failure clinical records', 'https://archive.ics.uci.edu/dataset/519/heart+failure+clinical+records']], 'health', 'GL']],
    m5: [[3, 'Heat & smoke health impacts', 'Model excess health events during the 2021 heat dome / smoke seasons.', ['coroners', 'climate', 'bccdc'], 'health', 'BC']],
    m6: [[4, 'Portfolio: Health indicator data mart + dashboard', 'Tested data mart and Power BI/Streamlit dashboard of public health indicators for Northern BC.', ['bccdc', 'hinfobase', 'cihi'], 'health', 'PG']],
    m7: [[5, 'Capstone: Unregulated drug toxicity analytics', 'Spatial-temporal analysis of drug toxicity deaths vs service access across BC, handled with care and community framing.', ['coroners', 'bccdc', ['Toward the Heart site finder', 'https://towardtheheart.com/site-finder']], 'health', 'BC']],
  },
});

SPECS.push({
  id: 'env', type: 'ind', t: 'Environmental / Climate Data Science', c: '#2e7d32', rec: ['geo', 'ts', 'rlang'],
  d: 'Climate data, hydrology, air quality, biodiversity, wildfire and environmental monitoring (ECCC, BC ENV, Alberta EPA, consultancies).',
  g: [{ ph: 'p3', t: 'Environment: Data', n: [
    N('env-data', 'Environmental & climate data formats', '2–3 wks', 'NetCDF/Zarr gridded data, climate models (CMIP6), station data, hydrometric data and environmental monitoring networks.',
      ['Station data: ECCC climate, BC/AB air-quality networks, WSC hydrometric.', 'Gridded data: NetCDF, Zarr, CF conventions; xarray.', 'Reanalysis (ERA5) and climate projections (CMIP6, ClimateData.ca downscaled).', 'Climate indices (degree days, frost-free days, extremes).', 'Data QA for sensors: gaps, flatlines, drift.', 'Environmental regulations and guidelines (CCME, BC water quality guidelines).'],
      ['T:Open a NetCDF with xarray, subset BC, and compute a monthly climatology.', 'P:Compare 1991–2020 normals with 2041–2070 projections for PG, Vancouver and Calgary from ClimateData.ca.', 'T:Write automated QA flags for a sensor time series.'],
      ['xarray-tut', 'pythia', ['ClimateData.ca', 'https://climatedata.ca/', F], ['Copernicus Climate Data Store (ERA5)', 'https://cds.climate.copernicus.eu/', F], ['ECCC historical climate data', 'https://climate.weather.gc.ca/', F], bk('Climate Change Science: A Primer', 'climate change science primer'), 'earthlab']),
  ]}, { ph: 'p5', t: 'Environment: Methods', n: [
    N('env-model', 'Environmental modelling & ecology', '3 wks', 'Species distribution models, hydrological modelling, extreme value analysis, environmental impact assessment and climate risk.',
      ['Species distribution models (MaxEnt-style, presence-only issues).', 'Extreme value analysis (return periods, GEV) for floods and heat.', 'Hydrological models (concepts; HBV/rainfall-runoff).', 'Air quality modelling and exposure.', 'Environmental impact assessment and cumulative effects in BC.', 'Climate risk and adaptation analytics.'],
      ['T:Compute the 100-year flood estimate for a WSC gauge with GEV and give a CI.', 'P:Species distribution model for a BC species at risk with spatial CV.', 'T:Explain why "100-year flood" doesn\'t mean once every 100 years.'],
      [['scipy.stats genextreme', 'https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.genextreme.html', F], ['elapid (species distribution models in Python)', 'https://earth-chris.github.io/elapid/', F], ['BC Cumulative Effects Framework', 'https://www2.gov.bc.ca/gov/content/environment/natural-resource-stewardship/cumulative-effects-framework', F], bk('An Introduction to Statistical Modeling of Extreme Values (Coles)', 'statistical modeling of extreme values coles'), 'earthlab', ['GBIF', 'https://www.gbif.org/', F]]),
  ]}],
  p: {
    m2: [[1, 'Climate normals comparison', 'Compare climate normals for PG, Victoria, Edmonton and Calgary.', ['climate'], 'env', 'CA']],
    m3: [[2, 'Air quality during smoke events', 'PM2.5 time series around major fire seasons across BC/AB.', [bcdc('air quality'), abod('air quality')], 'env', 'CA']],
    m4: [[3, 'Flood frequency analysis', 'GEV-based return periods for BC rivers (e.g. Fraser at Hope), including 2021 atmospheric-river context.', ['hydat'], 'env', 'BC']],
    m5: [[3, 'Species-at-risk distribution model', 'SDM for a BC species with GBIF/iNat records, climate rasters and spatial CV.', ['gbif', 'inat', bccdc_cdc()], 'env', 'BC']],
    m6: [[4, 'Portfolio: Environmental monitoring pipeline', 'Automated pipeline ingesting hydrometric + air-quality data with QA flags and alerting.', ['hydat', bcdc('air quality')], 'env', 'BC']],
    m7: [[5, 'Capstone: Community climate risk assessment', 'Heat, flood and wildfire risk for a BC/AB community combining projections, hazards and exposure.', [['ClimateData.ca', 'https://climatedata.ca/'], 'hydat', 'census'], 'env', 'CA']],
  },
});
function bccdc_cdc() { return ['BC Conservation Data Centre', 'https://www2.gov.bc.ca/gov/content/environment/plants-animals-ecosystems/conservation-data-centre']; }

SPECS.push({
  id: 'industrial', type: 'ind', t: 'Industrial / Engineering Data Science', c: '#455a64', rec: ['cad', 'civil3d', 'or', 'ts'],
  d: 'Sensor/IoT analytics, predictive maintenance, quality control, asset management and civil/municipal infrastructure analytics.',
  g: [{ ph: 'p4', t: 'Engineering: Foundations', n: [
    N('eng-found', 'Engineering & infrastructure foundations', '3 wks', 'Units, physics basics, reading drawings, municipal infrastructure systems (water, sewer, roads), asset management and engineering standards in BC/AB.',
      ['Engineering units and dimensional analysis revisited.', 'Read engineering drawings: plans, profiles, cross-sections.', 'Municipal infrastructure: water distribution, sanitary/storm sewer, roads, bridges.', 'Asset management: condition, criticality, lifecycle cost (Asset Management BC, FCM MAMP).', 'Standards: MMCD (BC), City of Edmonton/Calgary design standards.', 'Role of professional engineers (EGBC, APEGA) and how DS supports them.'],
      ['T:Read a municipal plan/profile drawing and extract pipe size, slope and inverts.', 'P:Asset inventory analysis: age and condition distribution of a city\'s water mains.', 'T:Explain risk = likelihood × consequence for infrastructure assets.'],
      [['Asset Management BC', 'https://www.assetmanagementbc.ca/', F], ['FCM Municipal Asset Management Program', 'https://fcm.ca/en/programs/municipal-asset-management-program', F], ['MMCD infrastructure standards', 'https://mmcd.net/infrastructure-data-standards/', M], ['City of Edmonton design & construction standards', 'https://www.edmonton.ca/city_government/documents/design-and-construction-standards', F], ['EGBC', 'https://www.egbc.ca/', F], bk('Print Reading for Construction', 'print reading for construction brown')]),
  ]}, { ph: 'p5', t: 'Engineering: Methods', n: [
    N('eng-pdm', 'Sensors, IoT & predictive maintenance', '3 wks', 'Sensor data, signal processing, remaining useful life, survival models, SPC and reliability engineering.',
      ['Sensor data: sampling rates, resampling, noise, filtering (FFT basics).', 'Statistical process control (control charts, Cpk).', 'Reliability: Weibull analysis, MTBF.', 'Remaining useful life with survival/regression models.', 'Anomaly detection on multivariate sensors.', 'Edge vs cloud analytics; OT/IT data (SCADA, historians like PI).'],
      ['T:Build X-bar/R control charts and identify out-of-control points.', 'P:RUL prediction on NASA C-MAPSS with proper time-based validation.', 'T:Fit a Weibull distribution to failure times and interpret the shape parameter.'],
      [['NASA C-MAPSS turbofan data (Kaggle mirrors)', 'https://www.kaggle.com/datasets?search=cmapss', F], ['reliability (Python)', 'https://reliability.readthedocs.io/', F], ['NIST Engineering Statistics Handbook', 'https://www.itl.nist.gov/div898/handbook/', F], ['SciPy signal', 'https://docs.scipy.org/doc/scipy/reference/signal.html', F], bk('Introduction to Statistical Quality Control (Montgomery)', 'introduction to statistical quality control montgomery')]),
    N('eng-infra', 'Infrastructure & water network analytics', '3 wks', 'Pipe-break prediction, pavement deterioration, hydraulic models (EPANET/WNTR), capital planning optimisation.',
      ['Pipe break prediction (survival/Poisson models).', 'Pavement condition index and deterioration curves.', 'Water network hydraulics with EPANET/WNTR.', 'Stormwater and culvert capacity basics.', 'Capital-plan optimisation under budget.', 'Integrate GIS/CAD asset data.'],
      ['T:Run a WNTR hydraulic simulation and identify low-pressure nodes.', 'P:Water-main break risk model and 10-year renewal plan for Edmonton or Calgary.', 'T:Explain deterioration curves and when to intervene.'],
      [['WNTR (water network tool)', 'https://usepa.github.io/WNTR/', F], ['EPANET', 'https://www.epa.gov/water-research/epanet', F], ['Asset Management BC', 'https://www.assetmanagementbc.ca/', F], ['Google OR-Tools', 'https://developers.google.com/optimization', F], bk('Infrastructure Asset Management', 'infrastructure asset management hudson haas')]),
  ]}],
  p: {
    m3: [[2, 'Road condition dashboard', 'Pavement or road condition by neighbourhood for Calgary/Edmonton.', [cgy('pavement'), edm('road')], 'eng', 'AB']],
    m4: [[3, 'Control charts on water quality', 'SPC on municipal treated-water quality parameters.', [cgy('water quality'), edm('water quality')], 'util', 'AB']],
    m5: [[3, 'Pipe break prediction', 'Survival model for water-main breaks with age, material and soil features.', [edm('water main breaks'), cgy('water main breaks')], 'eng', 'AB'],
         [3, 'Bridge condition analysis', 'Model BC/AB bridge condition ratings against age and traffic.', [bcdc('bridge'), abod('bridge')], 'eng', 'CA']],
    m6: [[4, 'Portfolio: Asset management decision tool', 'Web app combining GIS assets, deterioration model and budget optimisation for capital planning.', [edm('water mains'), kam_src('assets')], 'eng', 'AB']],
    m7: [[5, 'Capstone: Culvert climate-resilience prioritisation', 'Culvert inventory + hydrology + climate scenarios → upgrade priorities and costs for a BC region.', [bcdc('culverts'), 'hydat', ['ClimateData.ca', 'https://climatedata.ca/']], 'eng', 'BC']],
  },
});

SPECS.push({
  id: 'publicsector', type: 'ind', t: 'Public Sector & Policy Analytics', c: '#0d47a1', rec: ['causal', 'powerbi', 'geo', 'rlang'],
  d: 'Municipal, provincial and federal government analytics: performance measurement, program evaluation, budgeting, census and survey data.',
  g: [{ ph: 'p3', t: 'Public Sector', n: [
    N('gov-found', 'How government works & government data', '2 wks', 'Municipal/regional/provincial/federal roles, budgeting, service plans, performance measurement, and the data each level produces (including StatCan).',
      ['Levels of government and who does what (BC municipalities and regional districts, AB municipalities, provinces, federal).', 'Budgets, service plans, performance measures.', 'Census geography: DA, CT, CSD, CMA; census and survey products.', 'Administrative data vs survey data.', 'FOI, open data policies, privacy (FIPPA, AB privacy law, Privacy Act).', 'Writing for government: briefing notes, decision notes, plain language.'],
      ['T:Explain the census geographic hierarchy and when to use each level.', 'P:Performance-measure dashboard for a BC ministry service plan or city annual report.', 'P:Write a briefing note using real data for a municipal issue.'],
      [['StatCan census dictionary', 'https://www12.statcan.gc.ca/census-recensement/2021/ref/dict/index-eng.cfm', F], ['BC Budget & service plans', 'https://www.bcbudget.gov.bc.ca/', F], ['BC Local Government information', 'https://www2.gov.bc.ca/gov/content/governments/local-governments', F], 'tc-stats', ['Canada School of Public Service (some free courses)', 'https://www.csps-efpc.gc.ca/', F], bk('Public Policy Analysis (Dunn)', 'public policy analysis dunn')]),
    N('gov-eval', 'Program evaluation & surveys', '3 wks', 'Logic models, evaluation designs, survey design and weighting, and Treasury Board/provincial evaluation practice.',
      ['Logic models and theory of change.', 'Evaluation types: formative, process, outcome, cost-effectiveness.', 'Survey design: sampling, questionnaire design, non-response, weighting.', 'Analyse StatCan PUMFs with weights.', 'Cost-benefit analysis basics.', 'GBA Plus (Gender-based Analysis Plus).'],
      ['T:Draw a logic model for a real BC/AB program.', 'P:Design a survey for a municipal service, including sample size and weighting plan.', 'T:Explain GBA Plus and apply it to one of your analyses.'],
      [['TBS Policy on Results / evaluation', 'https://www.canada.ca/en/treasury-board-secretariat/services/audit-evaluation/evaluation-government-canada.html', F], ['GBA Plus course (free)', 'https://women-gender-equality.canada.ca/en/gender-based-analysis-plus.html', F], bk('Survey Methodology (Groves et al.)', 'survey methodology groves'), ['StatCan PUMFs', 'https://www150.statcan.gc.ca/n1/en/type/data?MM=1', F], 'mixtape', bk('Program Evaluation (Royse)', 'program evaluation royse')]),
  ]}],
  p: {
    m2: [[1, 'Municipal budget breakdown', 'Visualise a city budget (Vancouver, Victoria, PG, Edmonton or Calgary) by department and change over time.', ['van', 'edm', 'cgy'], 'gov', 'CA']],
    m3: [[2, 'Census neighbourhood profiles', 'Automated neighbourhood profile reports for a city from census DAs.', ['census', 'boundaries'], 'gov', 'CA'],
         [3, 'Service plan performance tracker', 'Track a BC ministry\'s performance measures across years against targets.', [['BC Budget', 'https://www.bcbudget.gov.bc.ca/']], 'gov', 'BC']],
    m4: [[3, 'Weighted survey analysis', 'Analyse a StatCan PUMF (e.g. Canadian Community Health Survey) with correct weights and bootstrap.', [['StatCan PUMFs', 'https://www150.statcan.gc.ca/n1/en/type/data?MM=1']], 'gov', 'CA']],
    m7: [[5, 'Capstone: Municipal evidence-based budget review', 'Service-level cost and performance analysis for a BC/AB city with options and a council presentation.', ['pg', 'edm', 'cgy'], 'gov', 'CA']],
  },
});

SPECS.push({
  id: 'crime', type: 'ind', t: 'Crime & Public Safety Analytics', c: '#4a148c', rec: ['geo', 'causal'],
  d: 'Crime analysis, police operations, emergency services and justice data, done responsibly (RCMP, VPD, CPS, EPS, municipal police, BC Corrections, AB Justice).',
  g: [{ ph: 'p3', t: 'Crime & Public Safety', n: [
    N('crime-found', 'Crime analysis foundations', '3 wks', 'Crime data (UCR, calls for service), crime theories (routine activity, crime pattern theory), tactical/strategic analysis, and the Canadian justice data landscape.',
      ['Data: UCR 2.2, calls for service, occurrences; reporting vs actual crime.', 'Crime Severity Index (StatCan).', 'Theories: routine activities, rational choice, crime pattern, broken windows (critiques).', 'Analysis types: tactical, strategic, administrative, intelligence.', 'Problem-oriented policing; SARA model.', 'Organisations: IACA, Canadian Association of Crime Analysts (if available), RCMP, municipal police.'],
      ['T:Explain the Crime Severity Index and why counts alone mislead.', 'P:Strategic crime profile for a BC/AB city: trends, seasonality, places, CSI comparison.', 'T:Apply SARA to a recurring problem (e.g. vehicle break-ins).'],
      [['StatCan: police-reported crime statistics', 'https://www150.statcan.gc.ca/n1/en/subjects/crime_and_justice', F], ['ASU Center for Problem-Oriented Policing', 'https://popcenter.asu.edu/', F], ['IACA (crime analysts association)', 'https://iaca.net/', P], bk('Crime Analysis with Crime Mapping (Santos)', 'crime analysis with crime mapping santos'), ['VPD GeoDASH open data', 'https://geodash.vpd.ca/opendata/', F]]),
    N('crime-ethics', 'Predictive policing, bias & responsible analytics', '2 wks', 'Spatial-temporal forecasting, risk-terrain modelling and network analysis, and why bias, feedback loops and community trust matter more than accuracy.',
      ['Hot-spot forecasting and its evaluation (PAI, PEI).', 'Risk terrain modelling.', 'Social network analysis in investigations (ethics).', 'Bias and feedback loops; over-policing; Charter considerations.', 'Race-based data collection standards (e.g. Alberta/Ontario standards, BC Human Rights Commissioner guidance).', 'Transparency and community engagement.'],
      ['T:Compute the Predictive Accuracy Index for a hot-spot forecast.', 'P:Hot-spot forecast with a bias audit and a "should this be deployed?" memo.', 'T:Explain the feedback-loop problem in predictive policing.'],
      [['BC Human Rights Commissioner: Disaggregated demographic data', 'https://bchumanrights.ca/publications/datacollection/', F], ['Risk Terrain Modeling', 'https://www.riskterrainmodeling.com/', M], 'wmd', ['Citizen Lab: To Surveil and Predict (Canada)', 'https://citizenlab.ca/2020/09/to-surveil-and-predict-a-human-rights-analysis-of-algorithmic-policing-in-canada/', F], 'esda', bk('Predictive Policing (RAND)', 'predictive policing rand perry')]),
  ]}],
  p: {
    m2: [[1, 'Crime Severity Index comparison', 'Compare CSI trends for Vancouver, Victoria, PG, Edmonton and Calgary.', [sc('crime severity index')], 'crime', 'CA']],
    m3: [[2, 'Calls-for-service temporal heatmap', 'Hour × day heatmaps by crime type with seasonality.', ['vpd', cgy('crime')], 'crime', 'VAN'],
         [3, 'Repeat & near-repeat victimisation', 'Near-repeat analysis of break-and-enters.', ['vpd'], 'crime', 'VAN']],
    m5: [[3, 'Hot-spot forecasting with PAI', 'Grid-based weekly hot-spot model with PAI evaluation and bias audit.', ['vpd', cgy('community crime statistics')], 'crime', 'CA']],
    m7: [[5, 'Capstone: Community safety & social determinants', 'Responsible analysis linking crime, 311, social determinants and services; co-designed recommendations.', ['vpd', 'van311', 'census'], 'crime', 'VAN']],
  },
});

SPECS.push({
  id: 'forestry', type: 'ind', t: 'Forestry & Natural Resources', c: '#33691e', rec: ['geo', 'env'],
  d: 'Forest inventory, mensuration, growth & yield, harvest planning, wildfire, forest health and silviculture (BC Ministry of Forests, licensees, consultants, BCTS, AB Agriculture & Forestry).',
  g: [{ ph: 'p3', t: 'Forestry', n: [
    N('for-found', 'Forest mensuration & inventory', '3 wks', 'Measure forests: DBH, height, basal area, volume, plot sampling, the BC VRI and Alberta AVI, and tenures and the cut-control system.',
      ['Tree measurements: DBH, height, crown; volume equations.', 'Plot sampling: fixed-area, variable-radius (prism), cruise design.', 'BC VRI and Alberta Vegetation Inventory structure.', 'Biogeoclimatic Ecosystem Classification (BEC).', 'Tenures, AAC, TSAs/TFLs, Timber Supply Review.', 'RESULTS (silviculture) and harvest billing data.'],
      ['T:Compute basal area/ha and stems/ha from a prism plot by hand.', 'P:VRI summary for a TSA (species, age classes, volume) with maps.', 'T:Explain AAC and how the Timber Supply Review sets it.'],
      [['BC Forest Inventory (VRI)', 'https://www2.gov.bc.ca/gov/content/industry/forestry/managing-our-forest-resources/forest-inventory', F], ['BEC (Biogeoclimatic Ecosystem Classification)', 'https://www.for.gov.bc.ca/hre/becweb/', F], ['BC Timber Supply Review', 'https://www2.gov.bc.ca/gov/content/industry/forestry/managing-our-forest-resources/timber-supply-review-and-allowable-annual-cut', F], bk('Forest Mensuration (Kershaw et al.)', 'forest mensuration kershaw'), ['UNBC Natural Resources programs (for local context)', 'https://www.unbc.ca/', F], yt('forest cruising prism plot')]),
    N('for-analytics', 'Forest analytics: growth & yield, fire, health', '3 wks', 'Growth and yield models (TIPSY/VDYP concepts), fire behaviour (FBP fuel types), forest health surveys, and remote-sensing-based inventory.',
      ['Growth & yield concepts; site index; VDYP/TIPSY.', 'Canadian Forest Fire Danger Rating System (FWI, FBP fuel types).', 'Forest health: aerial overview survey, mountain pine beetle, spruce beetle.', 'Enhanced forest inventory with LiDAR.', 'Carbon accounting basics (CBM-CFS3).', 'Indigenous forestry and co-management.'],
      ['T:Compute FWI components from weather data (cffdrs).', 'P:Map fire danger for the PG Fire Centre over a season.', 'P:Forest health trend analysis from aerial overview surveys.'],
      [['CWFIS fire weather & behaviour', 'https://cwfis.cfs.nrcan.gc.ca/', F], ['cffdrs (fire danger code)', 'https://github.com/cffdrs/cffdrs_py', F], ['BC Forest Health program', 'https://www2.gov.bc.ca/gov/content/industry/forestry/managing-our-forest-resources/forest-health', F], ['CBM-CFS3 carbon model', 'https://natural-resources.canada.ca/climate-change/climate-change-impacts-forests/carbon-accounting/carbon-budget-model/13107', F], 'lidr', bk('Forest Management and Planning (Bettinger)', 'forest management and planning bettinger')]),
  ]}],
  p: {
    m2: [[1, 'Harvest volumes by species', 'Billing data by species and region for the last 10 years.', [bcdc('harvest billing system')], 'forest', 'BC']],
    m3: [[2, 'TSA inventory profile', 'VRI summary and maps for the Prince George TSA.', ['vri'], 'forest', 'PG'],
         [3, 'Fire weather index calculator', 'Compute daily FWI for PG from ECCC weather and compare with CWFIS.', ['climate', 'cwfis'], 'forest', 'PG']],
    m4: [[3, 'Allometric equation fitting', 'Fit height-diameter and volume models from permanent sample plots.', [bcdc('permanent sample plots')], 'forest', 'BC']],
    m5: [[3, 'Regeneration success model', 'Predict free-growing success from RESULTS openings and site features.', [bcdc('RESULTS openings')], 'forest', 'BC']],
    m7: [[5, 'Capstone: Timber supply & disturbance scenario analysis', 'Simulate harvest + fire + beetle scenarios for a TSA and their effect on supply and carbon.', ['vri', bcdc('consolidated cutblocks'), bcdc('fire perimeters historical')], 'forest', 'BC']],
  },
});

SPECS.push({
  id: 'mining', type: 'ind', t: 'Mining & Geoscience', c: '#6d4c41', rec: ['geo', 'or'],
  d: 'Exploration, geochemistry, geophysics, resource estimation, mine operations and reclamation (BC and Alberta mining and oil sands, Teck, juniors, consultancies, BCGS, AGS).',
  g: [{ ph: 'p4', t: 'Mining & Geoscience', n: [
    N('min-found', 'Geology & mining foundations', '3 wks', 'Rocks, minerals, ore deposits, the mining lifecycle, exploration data, and Canadian disclosure (NI 43-101).',
      ['Rock types, minerals, structural geology basics.', 'Ore deposit types in BC (porphyry Cu-Au, VMS, etc.).', 'Mining lifecycle: exploration → feasibility → operation → closure/reclamation.', 'Data: drillholes (collar, survey, assay, lithology), geochemistry, geophysics.', 'NI 43-101 and CIM resource/reserve definitions.', 'BC MINFILE, MapPlace, BC Geological Survey; Alberta Geological Survey.'],
      ['T:Explain the difference between a mineral resource and a reserve (CIM).', 'P:Load drillhole collar/assay data into a database and plot downhole grades.', 'T:Describe a porphyry deposit and the data used to find one.'],
      [['BC Geological Survey', 'https://www2.gov.bc.ca/gov/content/industry/mineral-exploration-mining/british-columbia-geological-survey', F], ['MINFILE', 'https://minfile.gov.bc.ca/', F], ['Alberta Geological Survey', 'https://ags.aer.ca/', F], ['CIM Definition Standards', 'https://mrmr.cim.org/', F], ['Geology Kit / Coursera: Mining courses', 'https://www.coursera.org/search?query=mining', M], bk('Introductory Mining Engineering (Hartman)', 'introductory mining engineering hartman')]),
    N('min-analytics', 'Resource estimation & mining analytics', '3 wks', 'Compositing, geostatistical resource estimation, grade control, mine planning data and process/plant analytics.',
      ['Compositing and top-cutting assays.', 'Block models and grade estimation (IDW, kriging).', 'Grade-tonnage curves.', 'Fleet/haulage analytics, dispatch data.', 'Process plant data: recovery, throughput, SPC.', 'Tools: Leapfrog, Vulcan, Datamine (industry) vs open-source (PyGSLIB, gempy).'],
      ['T:Composite drillhole assays to 2 m and compare statistics.', 'P:Build a simple 3D block model with kriging and a grade-tonnage curve.', 'T:Explain the support effect (block vs sample variance).'],
      [['GemPy (3D geological modelling)', 'https://www.gempy.org/', F], 'pykrige', gbk.isaaks, ['PyVista (3D visualisation)', 'https://docs.pyvista.org/', F], ['Seequent Leapfrog (industry)', 'https://www.seequent.com/products-solutions/leapfrog-geo/', P], bk('Mineral Resource Estimation (Rossi & Deutsch)', 'mineral resource estimation rossi deutsch')]),
  ]}],
  p: {
    m3: [[2, 'Exploration activity explorer', 'MINFILE + tenures dashboard by commodity and region.', ['minfile', bcdc('mineral tenure')], 'mining', 'BC']],
    m4: [[3, 'Geochemical anomaly detection', 'Statistical anomaly thresholds for regional stream-sediment geochemistry.', ['bcgs'], 'mining', 'BC']],
    m5: [[3, 'Prospectivity ML', 'Predict MINFILE occurrences from geology and geochem with spatial CV.', ['minfile', 'bcgs'], 'mining', 'BC']],
    m6: [[4, 'Portfolio: Drillhole database & 3D viewer', 'PostgreSQL drillhole database + 3D web viewer of assays (PyVista/three.js).', [['Public drillhole data via BC ARIS reports', 'https://www2.gov.bc.ca/gov/content/industry/mineral-exploration-mining/british-columbia-geological-survey/assessmentreports']], 'mining', 'BC']],
    m7: [[5, 'Capstone: Mine reclamation & water quality analytics', 'Analyse reclamation and downstream water quality for a BC mine area with satellite change detection.', [bcdc('mine permits'), bcdc('water quality'), 'copernicus'], 'mining', 'BC']],
  },
});

SPECS.push({
  id: 'energy', type: 'ind', t: 'Energy & Utilities', c: '#f57f17', rec: ['ts', 'or'],
  d: 'Oil & gas, electricity markets, renewables, utilities and the energy transition (AER, AESO, BC Hydro, FortisBC, ATCO, EPCOR, ENMAX, oil sands operators).',
  g: [{ ph: 'p4', t: 'Energy', n: [
    N('en-found', 'Energy systems & markets', '3 wks', 'How electricity grids and markets work (AESO\'s deregulated market vs BC Hydro\'s Crown utility), oil & gas basics, and energy data sources.',
      ['Electricity: generation, transmission, distribution; load and capacity.', 'Alberta energy-only market and pool price vs BC Hydro regulation.', 'Oil & gas lifecycle: exploration, drilling, production, decline curves, abandonment.', 'Regulators and data: AER, BC Energy Regulator, CER, AESO.', 'Renewables and storage; emissions accounting.', 'Utility rates, customers and smart meter data.'],
      ['T:Explain how Alberta\'s pool price is set each hour.', 'P:Analyse AESO generation mix and price over 5 years.', 'T:Fit an Arps decline curve to a well\'s production history.'],
      [['AESO market & system reporting', 'https://www.aeso.ca/market/market-and-system-reporting/', F], ['Alberta Energy Regulator', 'https://www.aer.ca/', F], ['Canada Energy Regulator data', 'https://www.cer-rec.gc.ca/en/data-analysis/', F], ['BC Hydro', 'https://www.bchydro.com/', F], bk('Power System Economics (Stoft)', 'power system economics stoft'), cs('energy')]),
  ]}, { ph: 'p5', t: 'Energy: Methods', n: [
    N('en-analytics', 'Energy analytics: load, price, production & assets', '3 wks', 'Load and price forecasting, production forecasting, smart-meter analytics, grid asset risk and energy-transition scenario modelling.',
      ['Load forecasting with weather and calendar features.', 'Price forecasting and volatility.', 'Production forecasting and type curves.', 'Smart-meter clustering and disaggregation.', 'Grid asset risk (transformers, poles) and wildfire mitigation.', 'Capacity expansion / scenario models (intro).'],
      ['T:Build a day-ahead load forecast and report MAPE by season.', 'P:Cluster smart-meter-style load profiles from a public dataset.', 'P:Well production type-curve analysis for an Alberta play.'],
      ['fpp3', 'statsforecast', ['PyPSA (power system modelling)', 'https://pypsa.org/', F], ['Pecan Street / public smart-meter datasets (Kaggle)', 'https://www.kaggle.com/datasets?search=smart+meter', F], ['AER ST37 well list', 'https://www.aer.ca/providing-information/data-and-reports/statistical-reports/st37', F], bk('Energy Analytics (Kaminski)', 'energy analytics kaminski')]),
  ]}],
  p: {
    m2: [[1, 'Alberta generation mix', 'Generation by fuel type over time from AESO/CER data.', ['aeso', 'cer'], 'energy', 'AB']],
    m3: [[2, 'Well inventory by operator', 'AER ST37 analysis: wells by status, operator and region; inactive-well share.', ['aer_st37'], 'energy', 'AB']],
    m4: [[3, 'Decline curve analysis', 'Fit Arps decline curves to production data and estimate EUR.', ['aer', abod('production')], 'energy', 'AB']],
    m5: [[3, 'Pool price forecasting', 'Forecast AESO hourly pool price with weather and load features; evaluate spikes separately.', ['aeso', 'climate'], 'energy', 'AB']],
    m6: [[4, 'Portfolio: Energy transition tracker', 'Automated pipeline + dashboard of AB/BC generation, emissions and prices.', ['aeso', 'cer'], 'energy', 'CA']],
    m7: [[5, 'Capstone: Utility wildfire risk to power lines', 'Combine transmission/distribution line locations, fuel, weather and fire history to rank wildfire risk segments.', ['geofabrik', 'cwfis', 'vri'], 'util', 'BC']],
  },
});
