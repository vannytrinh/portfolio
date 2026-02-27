// List out research items details 
const papers = [
    {
        title: "In silico analysis reveals differential targeting of enterovirus species by commonly used PCR assays",
        link: "https://doi.org/10.1101/2024.09.13.612945",
        authors: "Van N. Trinh,  Nisha Mulakken,  Kara L. Nelson,  Nicholas Be,  Rose S. Kantor",
        details: "(Preprint) bioRxiv, September 2024."
    },
    {
        title: "Translation elongation as a rate limiting step of protein production",
        link: "https://doi.org/10.1101/2023.11.27.568910",
        authors: "Elijah F. Lyons, Lou C. Devanneaux, Ryan Y. Muller, Anna V. Freitas, Zuriah A. Meacham, Maria V. McSharry, Van N. Trinh, Anna J. Rogers, Nicholas T. Ingolia, Liana F. Lareau",
        details: "(Preprint) bioRxiv, November 2023."
    }
]

// Define the container and template
const container_papers = document.getElementById("papers-list");
const template_paper = document.getElementById("paper-template");

// Create each research item and append to container
papers.forEach(paper => {
    const paperElement = template_paper.content.cloneNode(true);
    paperElement.querySelector(".paper-title").textContent = paper.title;

    const linkEl = paperElement.querySelector(".paper-link");
    linkEl.href = paper.link;
    linkEl.textContent = paper.link + " ";
    // Add pop out link icon to links 
    const linkIcon = document.createElement("i");
    linkIcon.classList.add("fas", "fa-external-link-alt");
    linkEl.appendChild(linkIcon);

    const myName = "Van N. Trinh";
    const authorParts = paper.authors.split(myName);
    paperElement.querySelector(".paper-details").innerHTML = authorParts[0] + "<b>" + myName + "</b>" + authorParts[1] + "<br>" + paper.details;


    container_papers.appendChild(paperElement);
});

const posters = [
    {
        title: "Public Health Informatics and Technology Courses: Improving the PHIT Pipeline for underrepresented students",
        details: `UCI PHIT to LEAD (Leveraging Equity in Analytics and Data) Summit, September 2025. \n UCSF Health Equity and Anti-Racism Research Symposium, October 2025.`,
        img: "img/poster_ccphit.jpg", 
        height: 600,
        width: 800
    }, 
    {
        title: "In silico analysis reveals differential targeting of enterovirus species by commonly used PCR assays",
        details: `UCB SEED Scholars Research Symposium, September 2024.`,
        img: "img/poster_nelson.jpg",
        height: 800,
        width: 533
    },
    {
        title: "How do codon changes in the coding region affect translation elongation",
        details: `UCB Engineering Undergraduate Research Symposium, October 2022.`,
        img: "img/poster_lareau.jpg",
        height: 600,
        width: 800
    }
]

// Define the container and template
const container_posters = document.getElementById("posters-list");
const template_poster = document.getElementById("poster-template");

// Create each research item and append to container
posters.forEach(poster => {
    const posterElement = template_poster.content.cloneNode(true);
    posterElement.querySelector(".poster-title").textContent = poster.title;
    const detailsEl = posterElement.querySelector(".poster-details");
    
    detailsEl.textContent = poster.details;
    detailsEl.style.whiteSpace = "pre-line"

    const buttonEl = posterElement.querySelector(".toggle-image-btn");
    const imgEl = posterElement.querySelector("img");

    imgEl.src = poster.img;
    imgEl.width = poster.width;
    imgEl.height = poster.height;

    buttonEl.addEventListener("click", () => {
        const isHidden = imgEl.hasAttribute("hidden");

        if (isHidden) {
            imgEl.removeAttribute("hidden");
            buttonEl.textContent = "[Hide]";
        } else {
            imgEl.setAttribute("hidden", "");
            buttonEl.textContent = "[Show]";
        }
    });

    container_posters.appendChild(posterElement);
});

