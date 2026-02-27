document.addEventListener("DOMContentLoaded", () => {
  // List out experience items details 
  const experiences = [
    {
      date: "September 2025 – Present",
      title: "Clinical Laboratory Associate",
      company: "BillionToOne",
      companyLink: "https://www.billiontoone.com/",
      description: `As a member of the Prenatal CLA team, I accession
       patient samples, automate plasma isolation on liquid handling machines, 
       and perform buffy coat isolations. In addition, I implement coding projects 
       to improve lab efficiency.`
    },
    {
      date: "June 2025 – August 2025",
      title: "Public Health Data Intern",
      company: "Wehealth",
      companyLink: "https://wehealth.org/",
      description: `Through the PHapp, Wehealth provides a platform that
       connects public health departments across the US to the communities 
       they serve by making resources and information more accessible. 
       I developed code to analyze weather and census data to identify 
       communities with higher risk for heat related events, and built 
       dashboards to visualize the information. I also attended NACCHO 360 
       and spoke with public health professionals about challenges in public health communications.`
    }, 
    {
      date: "February 2025 – July 2025",
      title: "Undergraduate Researcher",
      company: "California Consortium for Public Health Informatics and Technology - UC Berkeley",
      companyLink: "https://publichealth.berkeley.edu/academics/public-health-informatics",
      description: `At UC Berkeley’s CCPHIT program, led by Professor Susan Ivey,
        I supported efforts to increase recruitment and retention of underrepresented
        minority students in the public health informatics and technology field. I 
        analyzed PHIT course enrollment data to assess outreach impact and manage 
        communications to guide students through course pathways and internship placement.`
    }, 
    {
      date: "February 2025 – July 2025",
      title: "Undergraduate Researcher",
      company: "DNA Sequencing Facility - UC Berkeley",
      companyLink: null,
      description: `Working with Facility Director Dr. Scott Geller, I 
      developed a pipeline to process adeno-associated virus (AAV) 
      sequencing data. My analysis identified top-performing variants 
      after in vivo selection to support downstream therapeutic development, 
      and compared variants across experiments.`
    }, 
    {
      date: "September 2024 – December 2024",
      title: "Undergraduate Researcher",
      company: "Holmes Lab - UC Berkeley",
      companyLink: "https://ihh.github.io/",
      description: `In Professor Ian Holmes’ lab, I led data retrieval efforts 
      to gather functional genomic data from online databases for machine 
      learning model training. I also participated in journal clubs that 
      deepened my understanding of genomics and ML, and shaped the direction 
      of our computational biology project.`
    }, 
    {
      date: "June 2023 - August 2024",
      title: "Undergraduate Researcher",
      company: "Nelson Lab - UC Berkeley",
      companyLink: "https://nelsongroup.berkeley.edu/",
      description: `As a researcher in the PREViEW (Pandemic Readiness and 
      Equity through Viral Epidemiology) team at UC Berkeley led by 
      Professor Kara Nelson, I used computational methods to explore how 
      mutations affect the reliability of PCR-based virus diagnostic and 
      quantification assays. I developed scripts to retrieve virus genomes, 
      simulated PCR amplification, and visualized shifts in assay performance 
      over time. I co-wrote a manuscript on this work and contributed to wet 
      lab efforts like RNA extraction, dPCR, and sequencing analysis of 
      wastewater samples.`
    }, 
    {
      date: "June 2022 - May 2023",
      title: "Undergraduate Researcher",
      company: "Lareau Lab - UC Berkeley",
      companyLink: "http://www.lareaulab.org/index.html",
      description: `Under the guidance of Professor Liana Lareau, I investigated 
      how synonymous codons affect protein expression. I engineered 6 gene 
      variants, expressed them in yeast, and used flow cytometry to measure 
      differences in protein output—gaining hands-on experience in gene editing, 
      cloning, and quantitative analysis.`
    }
  ];

  // Define the container and template
  const container = document.getElementById("experience-list");
  const template = document.getElementById("experience-template");

  // Create each experience item and append to container
  experiences.forEach((item) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector(".experience-date").textContent = item.date;
    clone.querySelector(".experience-title").textContent = item.title;
    clone.querySelector(".experience-description").textContent = item.description;

    const companyEl = clone.querySelector(".experience-company");

    // Only make it a link if a link exists
    if (item.companyLink) {
      companyEl.textContent = item.company + " ";
      // Add pop out link icon to links 
      const linkIcon = document.createElement("i");
      linkIcon.classList.add("fas", "fa-external-link-alt");
      linkIcon.style.fontSize = "0.75em"; // Make the icon smaller
      companyEl.appendChild(linkIcon);

      companyEl.href = item.companyLink;
    } else {
      companyEl.textContent = item.company;
      companyEl.removeAttribute("href");   // removes link behavior
      companyEl.style.pointerEvents = "none";
      companyEl.style.textDecoration = "none";
      companyEl.style.color = "inherit";   // matches normal text
    }

    container.appendChild(clone);
  });
});
