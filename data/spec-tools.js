/* Tool tracks: software that BC/AB postings ask for. */
Object.assign(RES, {
  'acad-help': ['AutoCAD help (Autodesk)', 'https://help.autodesk.com/view/ACD/2026/ENU/', F],
  'acad-start': ['Autodesk: Get started with AutoCAD', 'https://www.autodesk.com/learn/ondemand/collection/get-started-with-autocad', F],
  'acad-edu': ['Autodesk education licence (free for eligible learners)', 'https://www.autodesk.com/education/edu-software/overview', F],
  'autodesk-cert': ['Autodesk certifications', 'https://www.autodesk.com/certification/all-certifications', P],
  'c3d-help': ['Civil 3D help', 'https://help.autodesk.com/view/CIV3D/2026/ENU/', F],
  'c3d-90': ['Autodesk: Learn Civil 3D in 90 minutes', 'https://www.autodesk.com/learn/ondemand/course/learn-civil-3d-in-90-minutes', F],
  'c3d-cert': ['Autodesk: Civil 3D certification prep', 'https://www.autodesk.com/learn/ondemand/course/civil3d-infrastructure-design-cert-prep', F],
  'c3d-trial': ['Civil 3D free trial', 'https://www.autodesk.com/products/civil-3d/free-trial', F],
  'c3d-forum': ['Autodesk Civil 3D forum', 'https://forums.autodesk.com/t5/civil-3d-forum/bd-p/civil-3d-forum-en', F],
  'dynamo-c3d': ['Dynamo for Civil 3D primer', 'https://primer2.dynamobim.org/dynamo-for-civil-3d', F],
  'bc-c3d': ['BC MoTI Civil 3D standards & resources', 'https://www2.gov.bc.ca/gov/content/transportation/transportation-infrastructure/engineering-standards-guidelines/highway-design-survey/civil3d', F],
  'cgy-cad': ['City of Calgary CAD standards', 'https://www.calgary.ca/development/cad-standards.html', F],
  'ezdxf': ['ezdxf (read/write DXF in Python)', 'https://ezdxf.readthedocs.io/en/stable/', F],
  'qgis-dxf': ['QGIS: DXF export/import', 'https://docs.qgis.org/latest/en/docs/user_manual/managing_data_source/create_layers.html#creating-new-dxf-files', F],
  'arcgis-cad': ['ArcGIS Pro: CAD data', 'https://pro.arcgis.com/en/pro-app/latest/help/data/cad/cad-data-in-arcgis-pro.htm', F],
  'arcgis-acad': ['ArcGIS for AutoCAD', 'https://doc.arcgis.com/en/arcgis-for-autocad/', F],
  'librecad': ['LibreCAD (free 2D CAD)', 'https://librecad.org/', F],
  'qcad': ['QCAD (free 2D CAD)', 'https://www.qcad.org/en/', F],
  'mastering-acad': bk('Mastering AutoCAD (Omura)', 'mastering autocad omura'),
  'mastering-c3d': bk('Mastering Autodesk Civil 3D', 'mastering autodesk civil 3d'),
  'c3d-walz': bk('Autodesk Civil 3D: From Start to Finish (Walz)', 'autodesk civil 3d from start to finish walz'),
  'giesecke': bk('Technical Drawing with Engineering Graphics (Giesecke)', 'technical drawing with engineering graphics giesecke'),
});

SPECS.push({
  id: 'etl', type: 'tool', t: 'ETL / ELT tools', c: '#00796b', on: true, rec: ['powerbi'],
  d: 'Hands-on with the pipeline tools employers use: Power Query, FME, dbt, Airbyte/dlt, Azure Data Factory/Fabric pipelines and SSIS concepts.',
  g: [
    { ph: 'p3', after: 'sql-python', t: 'ETL Tools I', n: [
      N('etl-pq', 'Power Query (Excel & Power BI)', '2 wks', 'The low-code ETL tool in every Microsoft shop: connect, clean, merge, append and refresh data without code, plus the M language.',
        ['Connect to CSV, Excel, folders, web/API and databases.', 'Clean: types, split, unpivot, fill, replace, trim.', 'Merge (joins) and append; folder combines.', 'Query folding and performance.', 'M language basics; parameters and functions.', 'Refresh and document queries.'],
        ['T:Rebuild a pandas cleaning script in Power Query with identical output.', 'P:Combine 5 years of monthly city files from a folder into one refreshable table.', 'T:Explain query folding and show a step that breaks it.'],
        ['pq-docs', 'pq-book', 'leila', 'excelisfun', 'maven', ud('power query')]),
    ]},
    { ph: 'p6', after: 'etl-elt', t: 'ETL Tools II', n: [
      N('etl-fme', 'FME (Safe Software) for data integration', '2–3 wks', 'FME is the dominant ETL tool in BC government, municipalities and utilities, especially for spatial and CAD data, made in Surrey, BC.',
        ['FME Form basics: readers, writers, transformers, workspaces.', 'Attribute and schema manipulation.', 'Joins, tests, filters, aggregations.', 'Format translation (CSV/Excel/DB/GIS/CAD).', 'Parameters and automation; FME Flow concepts.', 'Logging and debugging (feature caching, inspection).'],
        ['T:Finish the FME Form basic course at FME Academy.', 'P:Workspace that validates and loads a monthly city dataset into Postgres with an error report.', 'T:Pass an FME certification practice exam.'],
        ['fme-academy', 'fme-transformers', 'fme-cert', ['FME Community', 'https://community.safe.com/', F], ['FME free trial / home licence', 'https://fme.safe.com/', M], yt('fme form tutorial')]),
      N('etl-modern', 'Modern data stack: dbt, Airbyte/dlt & cloud pipelines', '3 wks', 'ELT in practice: ingestion tools (Airbyte, dlt), transformation (dbt), and cloud orchestration (Azure Data Factory / Fabric pipelines, AWS Glue).',
        ['Ingestion: Airbyte connectors, dlt in Python.', 'dbt deep-dive: incremental models, snapshots, macros, tests, docs.', 'Azure Data Factory / Fabric Data Pipelines: copy activities, triggers, parameters.', 'SSIS concepts (legacy in many governments).', 'Secrets, environments (dev/test/prod), CI for dbt.', 'Cost and monitoring.'],
        ['T:Build a dbt project with incremental models and snapshots.', 'P:Airbyte or dlt → warehouse → dbt → BI, fully automated on BC/AB data.', 'T:Map one SSIS package\'s steps to a dbt + orchestrator design.'],
        ['dbt', 'dbt-learn', 'airbyte', 'dlt', ['Azure Data Factory docs', 'https://learn.microsoft.com/en-us/azure/data-factory/', F], 'fde', 'de-zoomcamp']),
    ]},
  ],
  p: {
    m3: [[2, 'Power Query folder combine', 'Refreshable Power Query combining monthly 311 extracts with cleaning steps documented.', ['van311'], 'gov', 'VAN']],
    m6: [[3, 'FME CAD-to-GIS translation', 'FME workspace converting DWG/DXF infrastructure drawings to a GIS geodatabase with attribute mapping.', [['Sample DXF files (ezdxf docs)', 'https://ezdxf.readthedocs.io/en/stable/'], ['City of Calgary CAD standards', 'https://www.calgary.ca/development/cad-standards.html']], 'eng', 'CGY'],
         [3, 'Fabric/ADF pipeline', 'Cloud pipeline copying open data to a lakehouse on schedule with parameters and monitoring.', ['bcdc'], 'gov', 'BC']],
  },
});

SPECS.push({
  id: 'powerbi', type: 'tool', t: 'Power BI', c: '#f2c811', on: true,
  d: 'Microsoft Power BI: the most requested BI tool in BC and Alberta government and industry postings.',
  g: [{ ph: 'p3', after: 'interactive-viz', t: 'Power BI', n: [
    N('pbi-model', 'Power BI data modelling & DAX', '3–4 wks', 'Star-schema models, relationships, DAX measures, time intelligence and performance.',
      ['Power BI Desktop tour; import vs DirectQuery.', 'Star schema: facts, dimensions, relationships, cardinality, filter direction.', 'DAX basics: calculated columns vs measures; CALCULATE; filter context.', 'Time intelligence with a date table.', 'Row-level security.', 'Performance analyser and VertiPaq basics.'],
      ['T:Explain filter context vs row context with an example measure.', 'T:Write YTD, prior-year and YoY % measures with a proper date table.', 'P:Star-schema model of Edmonton or Calgary 311 with 10 DAX measures.'],
      ['pbi-docs', 'dax-guide', 'sqlbi', 'sqlbi-yt', 'dax-def', 'guyincube', ['Microsoft Learn: PL-300 learning paths (free)', 'https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/', F]]),
    N('pbi-reports', 'Power BI reports, service & governance', '2–3 wks', 'Design effective reports, publish to the Power BI service, schedule refresh, use gateways, apps and workspaces, and pass PL-300.',
      ['Report design: layout, bookmarks, drill-through, tooltips.', 'Accessibility in Power BI reports.', 'Publish; workspaces; apps; sharing.', 'Scheduled refresh and on-premises gateways.', 'Deployment pipelines and Fabric basics.', 'Study for PL-300.'],
      ['T:Pass a PL-300 practice assessment at 80%+.', 'P:Publish a polished multi-page report (e.g. BC wildfire or Calgary permits) to Power BI service with scheduled refresh.', 'T:Make a report pass the accessibility checklist.'],
      ['pl300', 'pbi-docs', 'guyincube', 'ww', 'maven', ud('power bi'), bk('Power Pivot and Power BI (Collie & Singh)', 'power pivot and power bi collie')]),
  ]}],
  p: {
    m3: [
      [2, 'Power BI: Calgary building permits', 'Star schema + DAX + report with drill-through by community.', [cgy('building permits')], 'housing', 'CGY'],
      [3, 'Power BI: Northern BC health dashboard', 'Multi-page report with RLS demo on public health indicators.', ['bccdc', 'cihi'], 'health', 'PG'],
      [4, 'Portfolio: Power BI government KPI app', 'Service-plan KPI app for a BC ministry or city with time intelligence, bookmarks and accessible design.', ['bcdc', 'edm'], 'gov', 'BC'],
    ],
    m6: [[3, 'Power BI on a warehouse', 'Connect Power BI to your dbt warehouse; incremental refresh; deployment pipeline.', ['van311'], 'gov', 'VAN']],
  },
});

SPECS.push({
  id: 'tableau', type: 'tool', t: 'Tableau', c: '#e8762b',
  d: 'Tableau Desktop/Public: common in health authorities, universities and many private employers.',
  g: [{ ph: 'p3', after: 'interactive-viz', t: 'Tableau', n: [
    N('tab-basics', 'Tableau fundamentals', '2–3 wks', 'Connect, build views, calculated fields, LOD expressions, table calculations, dashboards and Tableau Public.',
      ['Dimensions vs measures; discrete vs continuous.', 'Core charts, maps and filters.', 'Calculated fields; LOD expressions (FIXED, INCLUDE, EXCLUDE).', 'Table calculations (running totals, percent of total).', 'Dashboards and actions; story points.', 'Publish to Tableau Public.'],
      ['T:Recreate 3 Workout Wednesday challenges.', 'T:Explain FIXED vs INCLUDE LOD with an example.', 'P:Publish an interactive dashboard on Tableau Public using BC/AB data.'],
      ['tab-train', 'tab-public', 'ww', 'mom', ['Tableau certification', 'https://www.tableau.com/learn/certification', P], ud('tableau'), bk('Tableau Desktop Cookbook', 'tableau desktop cookbook')]),
    N('tab-adv', 'Advanced Tableau & Prep', '2 wks', 'Tableau Prep for ETL, data modelling (relationships), performance, parameters and governance on Tableau Cloud/Server.',
      ['Tableau Prep flows.', 'Relationships vs joins; data model.', 'Parameters and parameter actions.', 'Performance recording and extracts.', 'Tableau Cloud/Server permissions and refresh.', 'Desktop Specialist / Data Analyst certification prep.'],
      ['T:Pass a Tableau Desktop Specialist practice exam.', 'P:Prep flow + dashboard with parameter actions for scenario analysis.', 'T:Speed up a slow workbook and document what changed.'],
      ['tab-train', ['Tableau Prep docs', 'https://help.tableau.com/current/prep/en-us/prep_welcome.htm', F], 'tab-public', 'ww', ud('tableau prep'), li('tableau')]),
  ]}],
  p: {
    m3: [
      [2, 'Tableau Public: Vancouver crime', 'Interactive crime dashboard with maps, trends and filters.', ['vpd'], 'crime', 'VAN'],
      [3, 'Makeover Monday x5', 'Five Makeover Monday entries with a reflection on each.', [['Makeover Monday', 'https://makeovermonday.co.uk/']], 'tech', 'GL'],
      [4, 'Portfolio: Tableau health access story', 'Story points on healthcare access in BC/AB with LOD calculations and maps.', ['odhf', 'census'], 'health', 'CA'],
    ],
  },
});

SPECS.push({
  id: 'cad', type: 'tool', t: 'CAD (AutoCAD)', c: '#b71c1c', rec: ['civil3d'],
  d: 'AutoCAD drafting and CAD–GIS integration, used by engineering firms, municipalities and utilities. Often paired with GIS roles in BC/AB.',
  g: [
    { ph: 'p2', after: 'm-geom', t: 'CAD Fundamentals', n: [
      N('cad-basics', 'Technical drawing & AutoCAD basics', '3–4 wks', 'Read and create 2D drawings: drawing/modify commands, layers, blocks, dimensions, layouts and plotting, to CAD standards.',
        ['Technical drawing conventions: views, scales, line types, title blocks.', 'Install AutoCAD (education/trial) or LibreCAD/QCAD for free practice.', 'Draw and modify commands; object snaps; coordinates (absolute, relative, polar).', 'Layers, linetypes, blocks and attributes.', 'Dimensions, text, annotative scaling.', 'Model vs paper space; layouts and plotting; CAD standards (Calgary, MMCD).'],
        ['T:Draw a site plan from a sketch with correct layers and dimensions.', 'P:Draft a simple lot plan with a title block, plotted to PDF at 1:500.', 'T:Explain model space vs paper space and annotative scaling.'],
        ['acad-start', 'acad-help', 'acad-edu', 'librecad', 'qcad', 'mastering-acad', 'giesecke', 'cgy-cad']),
    ]},
    { ph: 'p6', t: 'CAD Automation & Integration', n: [
      N('cad-gis', 'CAD–GIS integration & CAD automation', '2–3 wks', 'Move data between CAD and GIS correctly (coordinate systems, layers to features), and automate CAD with Python (ezdxf), LISP and scripts.',
        ['DWG/DXF structure: entities, layers, blocks, attributes.', 'Georeferencing CAD: local vs real-world coordinates, units, CRS assignment.', 'CAD → GIS in QGIS, ArcGIS Pro, FME and GDAL.', 'GIS → CAD exports for engineers.', 'Automate with ezdxf; intro to AutoLISP and script files.', 'ArcGIS for AutoCAD.'],
        ['T:Georeference a DXF site plan to NAD83(CSRS) UTM and overlay it on parcel data.', 'P:Python/ezdxf script that converts GIS features into a layered DXF to a city CAD standard.', 'T:List 5 things that go wrong in CAD→GIS conversion and how to fix each.'],
        [ud('autocad gis integration'), 'ezdxf', 'qgis-dxf', 'arcgis-cad', 'arcgis-acad', 'fme-academy', ['GDAL DXF driver', 'https://gdal.org/en/stable/drivers/vector/dxf.html', F], ['AfraLISP (AutoLISP tutorials)', 'https://www.afralisp.net/', F], ['Lee Mac LISP tutorials', 'https://lee-mac.com/tutorials.html', F]]),
    ]},
  ],
  p: {
    m2: [[2, 'CAD lot plan', 'Draft a residential lot plan to Calgary or MMCD CAD standards and plot to PDF.', [['City of Calgary CAD standards', 'https://www.calgary.ca/development/cad-standards.html']], 'eng', 'CGY']],
    m6: [[3, 'CAD ↔ GIS round trip', 'Convert a municipal DXF to GIS and back with attribute and CRS fidelity checks.', [['Sample DXF (ezdxf)', 'https://ezdxf.readthedocs.io/en/stable/'], 'pg'], 'eng', 'PG']],
  },
});

SPECS.push({
  id: 'civil3d', type: 'tool', t: 'Civil 3D', c: '#880e4f', rec: ['cad', 'geo'],
  d: 'Autodesk Civil 3D for surfaces, alignments, profiles, corridors, grading and pipe networks: the civil-engineering design platform of BC MoTI and most municipalities and consultants.',
  g: [
    { ph: 'p4', t: 'Civil 3D', n: [
      N('c3d-basics', 'Civil 3D: points, surfaces & alignments', '3–4 wks', 'Survey points, TIN surfaces from survey/LiDAR, contours, alignments and profiles: the core civil design objects.',
        ['Interface, templates, drawing settings (coordinate system, units).', 'COGO points, point groups, description keys.', 'Surfaces from points, breaklines and LiDAR; contours; surface analysis (slope, elevation bands).', 'Horizontal alignments and design criteria.', 'Profiles from surfaces and design profiles.', 'BC MoTI Civil 3D standards and templates.'],
        ['T:Finish "Learn Civil 3D in 90 Minutes".', 'P:Build a surface from LidarBC ground points and design a 500 m road alignment and profile.', 'T:Explain TIN vs grid surfaces and breaklines.'],
        ['c3d-90', 'c3d-help', 'c3d-trial', 'bc-c3d', 'mastering-c3d', 'c3d-walz', 'c3d-forum']),
    ]},
    { ph: 'p5', t: 'Civil 3D Advanced', n: [
      N('c3d-adv', 'Corridors, grading, pipes & automation', '3–4 wks', 'Corridors and assemblies, grading and volumes, pipe/pressure networks, plan production, data shortcuts and Dynamo automation, plus exchanging data with GIS and data science workflows.',
        ['Assemblies, subassemblies and corridors; cross-sections.', 'Earthwork volumes (cut/fill) and mass haul.', 'Grading objects and feature lines.', 'Gravity and pressure pipe networks (storm, sanitary, water).', 'Plan production and data shortcuts.', 'Dynamo for Civil 3D; export to GIS (LandXML, IFC, ArcGIS for AutoCAD).'],
        ['T:Pass a Civil 3D certification practice exam.', 'P:Design a short road corridor with ditches, compute cut/fill and produce plan/profile sheets.', 'P:Dynamo graph that extracts pipe network attributes to CSV for analysis in Python.'],
        ['c3d-cert', 'dynamo-c3d', 'c3d-help', 'mastering-c3d', ['Dynamo forum: Civil 3D', 'https://forum.dynamobim.com/c/civil3d/', F], 'autodesk-cert', li('civil 3d')]),
    ]},
  ],
  p: {
    m4: [[3, 'LiDAR surface & volume', 'Create a Civil 3D surface from LidarBC and compute a stockpile or pond volume.', ['lidarbc'], 'eng', 'BC']],
    m5: [[3, 'Road alignment design', 'Alignment + profile + corridor for a rural road near PG to MoTI standards.', ['lidarbc', ['BC MoTI Civil 3D resources', 'https://www2.gov.bc.ca/gov/content/transportation/transportation-infrastructure/engineering-standards-guidelines/highway-design-survey/civil3d']], 'eng', 'PG']],
    m7: [[5, 'Capstone: Data-driven civil design', 'Combine Civil 3D design with GIS and data science (e.g. culvert sizing from hydrology analysis, pipe renewal from break models) in one documented project.', ['hydat', 'lidarbc', bcdc('culverts')], 'eng', 'BC']],
  },
});
