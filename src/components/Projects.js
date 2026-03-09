function Projects() {
  const projects = [
    {
      title: "Hospital Readmission Prediction (Diabetes)",
      desc: "Built and evaluated machine learning models to predict 30-day hospital readmission risk for diabetic patients using a dataset of ~25,000 records. Performed EDA, preprocessing (encoding, handling missing values), trained models including Logistic Regression, Random Forest, XGBoost, and Explainable Boosting Machine (EBM). Achieved best performance with XGBoost (ROC-AUC 0.66). Used SHAP and EBM for model explainability. Key insight: Previous hospital utilization (inpatient visits, length of stay, medication count) dominates readmission risk over diabetes-specific features.",
      subProjects: [
        {
          name: "Project Presentation Slides",
          purpose: "Comprehensive 20-slide deck covering problem statement, EDA, methodology, model comparison, explainability (SHAP/EBM), key findings, and future work",
          insights: [
            "Dataset: 25k records, 17→48 features after encoding; near-balanced target (47% readmitted)",
            "Top predictors: number of inpatient visits, outpatient visits, medications, time in hospital",
            "XGBoost best model: ROC-AUC 0.6601, accuracy 0.6142",
            "Explainability shows non-linear effects and strong hospital utilization signals",
          ],
          link: "https://docs.google.com/presentation/d/1kaBTo1H-B808RhJYB0ywe4k5gpMF4vyr/edit?usp=sharing",
        },
        {
          name: "Prediction Notebook - PDF Export",
          purpose: "Complete end-to-end ML pipeline documentation (read-only version with code, visuals, and results)",
          insights: [
            "Data cleaning, feature engineering, handling missing values as categories",
            "Model comparison: XGBoost > Random Forest > EBM > Logistic Regression",
            "SHAP & EBM analysis: inpatient visits increase risk significantly",
            "Diabetes medication and A1C/glucose tests are relevant but secondary",
          ],
          link: "https://drive.google.com/file/d/1CIA2k0o9TBDbCtBbbhPvuVUETWxTCEts/view?usp=sharing",
        },
        {
          name: "Prediction Notebook - Editable Colab",
          purpose: "Interactive source code for full ML pipeline: preprocessing, modeling, evaluation, and explainability",
          insights: [
            "Used scikit-learn, XGBoost, interpretML (EBM), SHAP library",
            "Feature importance & shape functions reveal non-linear risk patterns",
            "Interactions analyzed (e.g., age with inpatient visits)",
            "Ready for deployment experimentation or further tuning",
          ],
          link: "https://drive.google.com/file/d/1VWUIQjckpF2GEb0D8kxnYlDD6Uk5W7Dw/view?usp=sharing",
        },
      ],
    },
    {
      title: "Healthcare Data Analytics Project",
      desc: "Developed interactive Tableau dashboards to analyze immunization data, emergency room visits, patient encounters, and healthcare trends. These visualizations help monitor patient trends, hospital workload, vaccination coverage, and resource allocation.",
      subProjects: [
        {
          name: "Immunization Dashboard",
          purpose: "Analyze vaccination coverage across different patient groups",
          insights: [
            "Identified populations with low immunization coverage",
            "Observed seasonal patterns in vaccination rates",
            "Highlighted regions requiring increased vaccination campaigns",
            "Provided insights for improving public health outreach",
          ],
          link: "https://public.tableau.com/shared/PPRW7CWPG?:display_count=n&:origin=viz_share_link",
        },
        {
          name: "ER Dashboard",
          purpose: "Monitor emergency room performance and patient flow",
          insights: [
            "Peak ER visit times were identified during evenings and weekends",
            "Longer waiting times were associated with higher patient volume periods",
            "Majority of ER visits were categorized as moderate severity cases",
            "Data helps hospitals allocate staff more efficiently",
          ],
          link: "https://public.tableau.com/views/ERDashboard_17727837608000/Dashboard1",
        },
        {
          name: "Encounter Dashboard 1",
          purpose: "Analyze patient encounter trends across departments",
          insights: [
            "General medicine recorded the highest number of patient encounters",
            "Repeat patient visits were common among chronic disease cases",
            "Certain departments experienced higher patient loads",
            "Insights help optimize hospital resource distribution",
          ],
          link: "https://public.tableau.com/views/EncounterDashboard1_17727839994280/Dashboard2",
        },
        {
          name: "Encounter Dashboard 2",
          purpose: "Understand patient demographics and service utilization",
          insights: [
            "Higher encounter rates were observed among middle-aged and elderly patients",
            "Male and female patient visits showed different healthcare utilization patterns",
            "Certain medical conditions led to more frequent hospital visits",
            "Helps hospitals plan preventive care programs",
          ],
          link: "https://public.tableau.com/views/EncounterDashboard2_17727841153950/Dashboard1",
        },
      ],
    },
    {
      title: "E-commerce Sales Data Analysis with PySpark",
      desc: "Performed exploratory data analysis on e-commerce order data using PySpark in Google Colab. Covered environment setup, data loading from CSV, schema inspection, quality checks (no missing values), filtering high-value orders, aggregations by category/country, and descriptive statistics. Includes interactive Power BI dashboard for visualization. Dataset: 100 orders from 46 customers (Jan-Nov 2025), Electronics category leading with 44 orders, average order value ~$177.",
      subProjects: [
        {
          name: "PySpark Notebook - PDF Export",
          purpose: "Complete EDA pipeline documentation (read-only version)",
          insights: [
            "Clean data load via requests/CSV; schema: order_id (int), date (date), customer_id (int), etc.; no missing values",
            "Aggregations: Electronics (44), Furniture (24); countries balanced (12-13 each); status: Completed (70%)",
            "Filtering examples: High-value (>500): 10 orders (e.g., Laptops $719.99-$1709.98)",
            "Descriptive stats: Mean quantity 2.56, stddev $254 unit price",
          ],
          link: "https://drive.google.com/file/d/1yzS0CyXMl-AbOYqbj1mWg4Pji_VZHJ7w/view?usp=sharing",
        },
        {
          name: "PySpark Notebook - Editable Colab",
          purpose: "Interactive source notebook for full PySpark analysis and experimentation",
          insights: [
            "SparkSession initialization, schema inference, data quality checks",
            "High-value order filtering, group-by aggregations by category/country",
            "Statistical summary and trend identification for business insights",
            "Ready for extension (e.g., ML, forecasting)",
          ],
          link: "https://drive.google.com/file/d/1EdPvTdQTRB7bcvfPvqtyxbTT_XkqEeqI/view?usp=sharing",
        },
        {
          name: "Power BI Dashboard",
          purpose: "Interactive visualization of sales metrics, customer trends, and product performance",
          insights: [
            "Electronics dominates sales (44 orders, avg. unit price $177); top countries: USA/UK/Canada/Germany",
            "High-value orders (> $500) filtered: 10+ laptops/desks; no nulls in dataset",
            "Date range: 2025-01-15 to 2025-11-30; 70% orders 'Completed', avg. discount 9.2%",
            "Revenue insights: Laptops ($899.99) generate highest totals",
          ],
          link: "https://app.powerbi.com/groups/me/reports/15332003-afe5-452a-b6a4-1ddad79558cc/37c6626e630299a03060?experience=power-bi",
        },
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 px-5 sm:px-8 max-w-7xl mx-auto bg-slate-50/70 dark:bg-slate-950/30"
    >
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-10 sm:mb-14 text-primary text-center">
        Projects
      </h2>

      {projects.map((project, index) => (
        <div key={index} className="mb-16 sm:mb-20">
          <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mb-6 text-center">
            {project.title}
          </h3>

          <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 mb-10 sm:mb-12 text-center max-w-3xl mx-auto">
            {project.desc}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8">
            {project.subProjects.map((sub, subIndex) => (
              <div
                key={subIndex}
                className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  <h4 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-3">
                    {sub.name}
                  </h4>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-4">
                    <strong>Purpose:</strong> {sub.purpose}
                  </p>

                  <div className="mb-4 flex-grow">
                    <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 mb-2">
                      Key Insights:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                      {sub.insights.map((insight, i) => (
                        <li key={i}>{insight}</li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={sub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-auto 
                      inline-flex items-center justify-center 
                      gap-2
                      px-6 py-3 
                      bg-primary text-slate-900 
                      font-semibold text-base sm:text-lg
                      rounded-lg 
                      hover:bg-cyan-300 hover:text-slate-900 
                      transition-all duration-300 
                      shadow-md hover:shadow-lg
                      border border-primary/30 hover:border-primary/50
                    "
                  >
                    Open Project
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Projects;