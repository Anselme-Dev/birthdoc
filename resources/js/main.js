document.getElementById("wix-form").addEventListener("submit", async function (event){
    event.preventDefault()

    let nomEnfant = document.getElementById("nom").value
    let prenomEnfant = document.getElementById("prenom").value
    let dateNaissanceEnfant = document.getElementById("date_naissance").value
    let lieuNaissanceEnfant = document.getElementById("lieu_naissance").value
    let sexeEnfant = document.querySelector('input[name="sexe"]:checked')?.value || ""
    let nomPere = document.getElementById("nom_pere").value
    let dateNaissancePere = document.getElementById("date_naissance_pere").value
    let lieuNaissancePere = document.getElementById("lieu_naissance_pere").value
    let domicilePere = document.getElementById("domicile_pere").value
    let professionPere = document.getElementById("profession_pere").value
    let nomMere = document.getElementById("nom_mere").value
    let dateNaissanceMere = document.getElementById("date_naissance_mere").value
    let lieuNaissanceMere = document.getElementById("lieu_naissance_mere").value
    let domicileMere = document.getElementById("domicile_mere").value
    let professionMere = document.getElementById("profession_mere").value

    const {jsPDF} = window.jspdf
    const doc = new jsPDF()

    // En-tête officiel
    doc.setFont("times", "bold")
    doc.setFontSize(12)
    doc.text("REPUBLIQUE DU CAMEROUN", 105, 15, {align: "center"})
    doc.setFont("times", "normal")
    doc.text("Paix - Travail - Patrie", 105, 22, {align: "center"})
    doc.setLineWidth(0.5)
    doc.line(20, 25, 190, 25)

    // Titre acte
    doc.setFont("times", "bold")
    doc.setFontSize(18)
    doc.text("ACTE DE NAISSANCE", 105, 38, {align: "center"})
    doc.setFontSize(12)
    doc.setFont("times", "normal")

    // Encadré principal
    doc.setDrawColor(0)
    doc.setLineWidth(0.3)
    doc.rect(20, 45, 170, 220)

    let y = 55
    
    doc.text(`Nom : ${nomEnfant}`, 25, y)
    y += 8
    doc.text(`Prénom : ${prenomEnfant}`, 25, y)
    y += 8
    doc.text(`Sexe : ${sexeEnfant}`, 25, y)
    y += 8
    doc.text(`Date de naissance : ${dateNaissanceEnfant}`, 25, y)
    y += 8
    doc.text(`Lieu de naissance : ${lieuNaissanceEnfant}`, 25, y)

    y += 12
    
    doc.text(`Nom du père : ${nomPere}`, 25, y)
    y += 8
    doc.text(`Né le : ${dateNaissancePere} à ${lieuNaissancePere}`, 25, y)
    y += 8
    doc.text(`Domicilié à : ${domicilePere}`, 25, y)
    y += 8
    doc.text(`Profession : ${professionPere}`, 25, y)

    y += 12
   
    doc.text(`Nom de la mère : ${nomMere}`, 25, y)
    y += 8
    doc.text(`Née le : ${dateNaissanceMere} à ${lieuNaissanceMere}`, 25, y)
    y += 8
    doc.text(`Domiciliée à : ${domicileMere}`, 25, y)
    y += 8
    doc.text(`Profession : ${professionMere}`, 25, y)

    // Signature
    y += 20
    doc.setFont("times", "italic")
    doc.text("Officier de l'état civil", 150, y)
    doc.setFont("times", "normal")

    doc.save("Acte_Naissance_Cameroun.pdf")
})