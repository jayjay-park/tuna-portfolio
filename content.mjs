export const profile = {
  name: 'Huseyin Tuna Erdinc',
  email: 'herdinc3@gatech.edu',
  scholar: 'https://scholar.google.com/citations?user=uNBr6-YAAAAJ&hl=en',
  linkedin: 'https://www.linkedin.com/in/huseyintunaerdinc1/',
  slim: 'https://slim.gatech.edu/people/huseyin-tuna-erdinc',
};

export const publications = [
  { id:'sage', year:2026, topic:'Generative modeling', title:'SAGE: Subsurface AI-driven Geostatistical Extraction with proxy posterior', authors:'Huseyin Tuna Erdinc, Ipsita Bhar, Rafael Orozco, Thales Souza, and Felix J. Herrmann', venue:'IMAGE 2026', type:'Oral presentation', url:'https://arxiv.org/abs/2604.00307', code:'https://github.com/slimgroup/SAGE', featured:true },
  { id:'openseisml', year:2026, topic:'Data & infrastructure', title:'OpenSeisML: Open Large-Scale Real Seismic and Well-log Dataset for Generative AI', authors:'Ipsita Bhar, Huseyin Tuna Erdinc, Thales Souza, Charles Jones, and Felix J. Herrmann', venue:'IMAGE 2026', type:'Poster presentation', url:'https://arxiv.org/abs/2605.20539', featured:true },
  { id:'power-scaled', year:2025, topic:'Uncertainty quantification', title:'Power-scaled Bayesian Inference with Score-based Generative Models', authors:'Huseyin Tuna Erdinc, Yunlin Zeng, Abhinav Prakash Gahlot, and Felix J. Herrmann', venue:'IMAGE 2025', type:'Oral presentation', url:'https://doi.org/10.1190/image2025-4305502.1', featured:true },
  { id:'full-waveform', year:2025, topic:'Uncertainty quantification', title:'Full-waveform variational inference with full common-image gathers and diffusion network', authors:'Yunlin Zeng, Huseyin Tuna Erdinc, Rafael Orozco, and Felix J. Herrmann', venue:'IMAGE 2025', type:'Oral presentation', url:'https://doi.org/10.1190/image2025-4316892.1' },
  { id:'wavelet', year:2025, topic:'Uncertainty quantification', title:'Efficient and scalable posterior surrogate for seismic inversion via wavelet score-based generative models', authors:'Ege Cirakman, Huseyin Tuna Erdinc, and Felix J. Herrmann', venue:'IMAGE 2025', type:'Oral presentation', url:'https://doi.org/10.1190/image2025-4314035.1' },
  { id:'geostatistics', year:2024, topic:'Generative modeling', title:'Generative Geostatistical Modeling from Incomplete Well and Imaged Seismic Observations with Diffusion Models', authors:'Huseyin Tuna Erdinc, Rafael Orozco, and Felix J. Herrmann', venue:'IMAGE 2024', type:'Oral presentation', url:'https://slimgroup.github.io/IMAGE2024/erdinc2024SEG/abstract.html' },
  { id:'co2-flow', year:2023, topic:'Carbon storage', title:'Inference of CO₂ flow patterns – a feasibility study', authors:'Abhinav Prakash Gahlot, Huseyin Tuna Erdinc, Rafael Orozco, Ziyi Yin, and Felix J. Herrmann', venue:'NeurIPS 2023 Workshop: Tackling Climate Change with Machine Learning', type:'Spotlight', url:'https://arxiv.org/abs/2311.00290' },
  { id:'leakage', year:2023, topic:'Carbon storage', title:'Enhancing CO₂ Leakage Detectability via Dataset Augmentation', authors:'Huseyin Tuna Erdinc, Abhinav Prakash Gahlot, Mathias Louboutin, and Felix J. Herrmann', venue:'IMAGE 2023', type:'Oral presentation', url:'https://slimgroup.github.io/IMAGE2023/DetectabilityWithVision/abstract.html' },
  { id:'derisking', year:2023, topic:'Carbon storage', title:'Derisking geologic carbon storage from high-resolution time-lapse seismic to explainable leakage detection', authors:'Ziyi Yin, Huseyin Tuna Erdinc, Abhinav Prakash Gahlot, Mathias Louboutin, and Felix J. Herrmann', venue:'The Leading Edge 42(1), 69–76', type:'Journal article', url:'https://doi.org/10.1190/tle42010069.1', featured:true },
];

export const projects = [
  {id:'sage', name:'SAGE', tag:'Generative subsurface modeling', summary:'Learning what lies between the wells.', text:'Sparse well logs reveal only a small part of the subsurface. SAGE learns a proxy posterior from well logs and migrated seismic images, then generates full-resolution velocity models from seismic images alone at inference.', connection:'A route from incomplete field observations to plausible subsurface models and training samples for learned inversion.', method:'Diffusion models · Proxy posteriors · Velocity-model synthesis', url:'https://arxiv.org/abs/2604.00307', code:'https://github.com/slimgroup/SAGE', paper:'Read SAGE'},
  {id:'openseisml', name:'OpenSeisML', tag:'Real data for generative AI', summary:'Bringing field data into the learning loop.', text:'A real seismic and well-log dataset curated from the UK National Data Repository. Reproducible processing connects seismic volumes and borehole measurements, supporting generative models grounded in field observations.', connection:'The data foundation for learning subsurface distributions beyond purely synthetic examples.', method:'Real seismic · Well logs · Reproducible curation', url:'https://arxiv.org/abs/2605.20539', paper:'Read OpenSeisML'},
  {id:'carbon-storage', name:'Carbon storage monitoring', tag:'Physics, learning & uncertainty', summary:'Making the invisible movement of CO₂ interpretable.', text:'My work connects time-lapse seismic imaging with learned leakage detection and inference of CO₂ flow patterns. The goal is to extract useful monitoring information from indirect observations, including when acquisition is sparse.', connection:'A practical setting where uncertainty, explainability, and acquisition cost matter together.', method:'Time-lapse seismic · Leakage detection · Flow inference', url:'https://doi.org/10.1190/tle42010069.1', paper:'Read the journal article', secondUrl:'https://arxiv.org/abs/2311.00290', secondLabel:'CO₂ flow study'},
];

export const researchFigures = {
  sage: {
    src:'assets/research/sage-field-results.png',
    title:'SAGE: inference from field observations',
    alt:'Two field-data examples comparing sparse well logs, migrated seismic images, SAGE velocity samples, and velocity traces at well locations.',
    caption:'Field examples pair sparse well measurements and seismic images with SAGE-generated velocity models. The traces compare generated samples with measured well logs.',
    credit:'Erdinc et al. (2026), Figure 4',
    source:'https://arxiv.org/html/2604.00307v1#S3.F4',
    original:'https://arxiv.org/html/2604.00307v1/figures/fig-4/Real-data-full-2.png',
    license:'https://creativecommons.org/licenses/by/4.0/',
    note:'Preliminary field-data results reported in the paper. Contains information provided by the North Sea Transition Authority and/or other third parties.',
    width:3080, height:826,
  },
  openseisml: {
    src:'assets/research/openseisml-well-tied-seismic.png',
    title:'OpenSeisML: seismic sections tied to wells',
    alt:'Two depth-domain seismic sections with colored well-log velocity measurements overlaid and a velocity scale in kilometers per second.',
    caption:'Two curated seismic sections in the depth domain, with well-log velocities overlaid. Each colored trace ties a borehole measurement to its seismic context.',
    credit:'Bhar et al. (2026), Figure 7',
    source:'https://arxiv.org/html/2605.20539v1',
    original:'https://arxiv.org/html/2605.20539v1/Overlaid.png',
    license:'https://creativecommons.org/licenses/by/4.0/',
    note:'Field data from the UK National Data Repository. Contains information provided by the North Sea Transition Authority and/or other third parties.',
    width:840, height:900,
  },
  'carbon-storage': {
    src:'assets/research/co2-leakage-workflow.png',
    title:'CO₂ monitoring: from seismic images to leakage detection',
    alt:'A workflow uses reverse-time migration images to train a vision-transformer classifier for regular and leaking CO₂ plumes. Examples show 160-, 100-, and 20-receiver acquisition configurations.',
    caption:'Time-lapse seismic images train a classifier to distinguish regular and leaking CO₂ plumes. The acquisition examples show how receiver sampling changes the images used for learning.',
    credit:'Erdinc et al. (2023), Figure 1',
    source:'https://slimgroup.github.io/IMAGE2023/DetectabilityWithVision/abstract.html',
    original:'https://slimgroup.github.io/IMAGE2023/DetectabilityWithVision/figs/figure1_final.png',
    note:'Workflow and simulated examples from “Enhancing CO₂ Leakage Detectability via Dataset Augmentation,” IMAGE 2023.',
    width:3860, height:2184,
  },
};

export const experience = [
  {date:'2022 — Present', title:'Graduate Research Assistant', org:'Georgia Institute of Technology', location:'Atlanta, GA', text:'Generative models for elastic properties and seismic inversion, neural-operator surrogates for digital twins, and scalable workflows for seismic and well-log data.', detail:'Electrical & Computer Engineering / Computational Science & Engineering'},
  {date:'May — Aug 2026', title:'Research Intern · MODS', org:'ExxonMobil', location:'Houston, TX', text:'Developed a 3D diffusion network for elastic-property construction within a multi-GPU full-waveform inversion workflow. Worked with real seismic angle stacks and well logs, and studied approaches to missing-data reconstruction.', detail:'Mentors: Anatoly Baumstein and Partha Routh'},
  {date:'May — Aug 2025', title:'Data Science Research Intern', org:'TGS', location:'Houston, TX', text:'Worked on cloud-native generative AI for seismic processing, neural architecture search, and physics-informed differentiable layers. Built experience with petabyte-scale MDIO/Zarr data pipelines and ONNX deployment.', detail:'Mentors: Mark Roberts and Alejandro Valenciano'},
];
