import React, { useState, useMemo } from 'react';
import { Search, X, Download, Ruler } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import './App.css';

const OrthesesThuasne = () => {
    const [activeTab, setActiveTab] = useState('catalogue'); // 'catalogue' ou 'mesures'
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('');
    const [selectedApplication, setSelectedApplication] = useState('');

    const data = {
        "DOS": {
            "Lombalgies/Douleurs lombaires": [
                "LombaStab (21cm, 26cm)",
                "LombaStab High (35cm, 40cm)",
                "Lombatech (21cm, 26cm)",
                "LombaSkin (21cm, 26cm)",
                "Lombacross Activity (21cm, 26cm)",
                "Lombafirst (21cm, 26cm)",
                "LombaStart (21cm, 26cm)"
            ],
            "Immobilisation post-opératoire": [
                "LombaStab Immo (avec corset thermoformable)",
                "LombaStab Dorso",
                "Sleeq MAX (TLSO)",
                "DorsoRigid 35",
                "OsteoMed Acute"
            ],
            "Fractures vertébrales/Ostéoporose": [
                "LombaStab High",
                "LombaStab Dorso",
                "DorsoRigid 35",
                "OsteoMed Acute"
            ],
            "Post-partum/Maternité": [
                "Lombamum (ceinture de maternité)",
                "Ortel P (ceinture pelvienne)"
            ],
            "Thoracique/Abdominale": [
                "Cemen (bande thoracique 15,5cm)",
                "Cemen (bande thoraco-abdominale)",
                "Dynabelt (16cm, 26cm, 33cm)",
                "Stomex (pour stomie, 25cm)"
            ],
            "Hernie": [
                "Ortel (bandage herniaire unilatéral/bilatéral)"
            ]
        },
        "COU": {
            "Torticolis/Arthrose cervicale": [
                "Ortel C1 Classic (souple, 8-10cm)",
                "Ortel C1 Anatomic (souple anatomique, 7,5-11cm)",
                "Ortel C2 Plus (semi-rigide, 7,5-11cm)"
            ],
            "Fractures/Immobilisation stricte": [
                "Ortel C3 (rigide, 9-13cm)",
                "Ortel C4 Rigid (rigide)",
                "Ortel C4 Vario (rigide réglable)",
                "Ortel T-Neck (immobilisation renforcé)",
                "Ortel T-Neck plus (avec support occipital)"
            ],
            "Post-opératoire": [
                "Ortel C1 Classic",
                "Ortel C2 Plus",
                "Ortel C3",
                "Ortel C4 Rigid",
                "Ortel T-Neck"
            ]
        },
        "ÉPAULE": {
            "Immobilisation coude au corps": [
                "ImmoClassic (écharpe)",
                "ImmoVest (gilet)",
                "Immo (avec maintien poignet/main)",
                "Scapulis (écharpe évolutive)"
            ],
            "Immobilisation avec abduction 30°": [
                "Scapulis + (avec coussin d'abduction)"
            ],
            "Fracture de la clavicule": [
                "Ligaflex sangles claviculaires"
            ],
            "Traumatismes/Luxation": [
                "ImmoClassic",
                "ImmoVest",
                "Scapulis",
                "Scapulis +"
            ],
            "Post-opératoire": [
                "ImmoVest",
                "Scapulis",
                "Scapulis +",
                "Immo"
            ]
        },
        "COUDE": {
            "Épicondylite (tennis/golf elbow)": [
                "Silistab Epi (coudière)",
                "Epi-med (bracelet rigide)",
                "Epi-Med PROMASTER (bracelet renforcé)"
            ],
            "Tendinopathies": [
                "Silistab Epi",
                "Epi-med",
                "Epi-Med PROMASTER"
            ],
            "Prévention récidives": [
                "Silistab Epi",
                "Epi-med"
            ]
        },
        "MAIN & POIGNET": {
            "Entorse du poignet": [
                "Ligaflex Action (stabilisation)",
                "Ligaflex Classic (immobilisation)",
                "Ligaflex Classic Open (ouverture totale)",
                "Ligaflex Pro (serrage rapide)",
                "Ligaflex Immo (évolutive, 3 positions)",
                "Dynastab Dual"
            ],
            "Entorse pouce/poignet": [
                "Ligaflex Pro+ (serrage rapide)",
                "Ligaflex Manu"
            ],
            "Fracture non chirurgicale": [
                "Ligaflex Classic",
                "Ligaflex Classic Open",
                "Ligaflex Pro",
                "Ligaflex Immo"
            ],
            "Fracture scaphoïde": [
                "Ligaflex Pro+",
                "Ligaflex Manu"
            ],
            "Rhizarthrose (arthrose du pouce)": [
                "Ligaflex Rhizo (stabilisation)",
                "Rhizo-pro (immobilisation rigide)",
                "Ligaflex Manu (port nocturne)"
            ],
            "Syndrome du canal carpien": [
                "Ligaflex Classic",
                "Ligaflex Classic Open",
                "Ligaflex Pro",
                "Ligaflex Immo",
                "Ligaflex Action"
            ],
            "Tendinite De Quervain": [
                "Ligaflex Pro+",
                "Ligaflex Manu"
            ],
            "Tendinopathies du poignet": [
                "Ligaflex Action",
                "Ligaflex Classic",
                "Ligaflex Pro",
                "Ligaflex Immo",
                "Dynastab Dual"
            ],
            "Traumatismes/Entorses du pouce": [
                "Rhizo-pro",
                "Ligaflex Rhizo"
            ],
            "Traumatologie des doigts": [
                "Ligaflex Finger (poignet-doigt)",
                "Bandes de maintien (syndactylie)"
            ],
            "Fracture 4e-5e métacarpe": [
                "Ligaflex Boxer (fracture du boxeur)"
            ],
            "Entorse/Luxation phalanges": [
                "Ligaflex Finger",
                "Bandes de maintien"
            ],
            "Post-opératoire main/poignet": [
                "Ligaflex Classic",
                "Ligaflex Classic Open",
                "Ligaflex Pro",
                "Ligaflex Immo",
                "Ligaflex Pro+",
                "Ligaflex Manu",
                "Ligaflex Finger",
                "Ligaflex Boxer"
            ]
        },
        "GENOU": {
            "Arthrose légère à modérée": [
                "Silistab Genu",
                "GenuPro Comfort",
                "Genu PROMASTER",
                "Patella Reliever",
                "Action Reliever"
            ],
            "Arthrose sévère (décharge)": [
                "Rebel Reliever",
                "UniReliever"
            ],
            "Douleurs/Effet proprioceptif": [
                "GenuAction (20-36mmHg)",
                "GenuExtrem (avec baleines, 20-36mmHg)",
                "Silistab Genu (rotulienne, 15-20mmHg)"
            ],
            "Immobilisation stricte": [
                "Ligaflex Immo 0° (attelle rigide)",
                "Ligaflex Immo 20° (attelle 20°)",
                "Ligaflex Immo (attelle souple)",
                "Genuimmo"
            ],
            "Instabilité/Laxité légère": [
                "GenuAction",
                "GenuExtrem",
                "Silistab Genu",
                "Ligastrap Genu"
            ],
            "Instabilité ligamentaire modérée": [
                "Genu Dynastab (articulée)",
                "Genu Ligaflex (courte/longue)",
                "Rebel Standard"
            ],
            "Instabilité ligamentaire importante": [
                "Genu Ligaflex ROM (avec réglages)",
                "Rebel (ligamentaire)",
                "Rebel Pro"
            ],
            "Rééducation post-opératoire": [
                "GenuStart ROM",
                "Genu Ligaflex ROM",
                "ROM-R"
            ],
            "Syndrome fémoro-patellaire": [
                "GenuPro Comfort (rotulienne)",
                "Genu PROMASTER",
                "Patella Reliever (réalignement)"
            ],
            "Tendinite rotulienne": [
                "Bandage rotulien",
                "Silistab Genu",
                "GenuPro Comfort"
            ]
        },
        "CHEVILLE & PIED": {
            "Entorse légère/Instabilité": [
                "Malleo 50 (tissu rigide)",
                "Ligastrap Malleo",
                "Malleo Dynastab Plus",
                "Silistab Malleo (21-30mmHg)"
            ],
            "Entorse grave": [
                "Malleo Dynastab (baleines)",
                "Malleoloc L/L3 (rigide)",
                "Ligacast Eco",
                "Aircast A60"
            ],
            "Fasciite plantaire/Épine calcanéenne": [
                "Dynastab Plantar (attelle nocturne)",
                "Archimed (semelle orthopédique)"
            ],
            "Fracture/Immobilisation": [
                "Ligacast Eco (botte de marche)",
                "Malleoloc L/L3"
            ],
            "Hallux valgus": [
                "Epitact protection/correction",
                "Thuasne orthèses correctives"
            ],
            "Métatarsalgie": [
                "Semelles Archimed",
                "Protections métatarsiennes"
            ],
            "Orteils en marteau": [
                "Protections/correcteurs Epitact"
            ],
            "Post-opératoire cheville": [
                "Ligacast Eco",
                "Malleoloc L/L3",
                "Malleo Dynastab"
            ],
            "Prévention/Sport": [
                "Malleo 50",
                "Ligastrap Malleo",
                "Aircast A60"
            ],
            "Tendinite d'Achille": [
                "Silistab Achilles (15-20mmHg)",
                "Achillomed",
                "Epicomed"
            ]
        },
        "HANCHE": {
            "Dysplasie de hanche (nouveau-né)": [
                "HIP-med (harnais)"
            ],
            "Luxation de hanche": [
                "HiplocEvo (orthèse avec limitation)"
            ]
        }
    };

    const mesuresData = {
        "GENOU - MOLLET": [
            { mesure: "Circonférence du genou", instruction: "Mesurer la circonférence du genou au milieu de la rotule, genou en légère flexion" },
            { mesure: "Taille", instruction: "Mesurer la taille" },
            { mesure: "Largeur du genou", instruction: "Mesurer la largeur du genou" },
            { mesure: "Hauteur sol-entrejambe", instruction: "Mesurer la hauteur sol-entrejambe" },
            { mesure: "Circonférence de la cuisse", instruction: "Mesurer la circonférence de la cuisse au plus fort ou à X cm au dessus du genou" },
            { mesure: "Cuisse et mollet", instruction: "Mesurer la circonférence de la cuisse X cm au dessus du genou et le tour du mollet Y cm en dessous du genou" },
            { mesure: "Circonférence du mollet", instruction: "Mesurer la circonférence du mollet Y cm en dessous du genou" }
        ],
        "DOS": [
            { mesure: "Tour de taille", instruction: "Mesurer le tour de taille au niveau du nombril" },
            { mesure: "Tour de hanches", instruction: "Mesurer le tour de hanches" }
        ],
        "COU": [
            { mesure: "Tour de cou", instruction: "Mesurer le tour de cou" },
            { mesure: "Hauteur de cou", instruction: "Mesurer la hauteur de cou, tête droite, de la trachée au menton" }
        ],
        "ÉPAULE - COUDE": [
            { mesure: "Circonférence sous poitrine", instruction: "Mesurer la circonférence sous la poitrine avec le bras lésé" },
            { mesure: "Circonférence sous coude", instruction: "Mesurer la circonférence 8 cm sous le coude" },
            { mesure: "Tour de bras", instruction: "Mesurer le tour de bras au niveau du biceps" }
        ],
        "POIGNET - DOIGTS": [
            { mesure: "Circonférence du poignet", instruction: "Mesurer la circonférence du poignet" },
            { mesure: "Circonférence de l'index", instruction: "Mesurer la circonférence de l'index à la base de l'ongle" },
            { mesure: "Distance doigt-poignet", instruction: "Mesurer la distance entre le bout du doigt lésé et le poignet" },
            { mesure: "Largeur de la main", instruction: "Mesurer la largeur de la main au niveau des métacarpes" }
        ],
        "CHEVILLE - PIED": [
            { mesure: "Circonférence cheville", instruction: "Mesurer la circonférence de la cheville au dessus de la malléole" },
            { mesure: "Longueur de pied", instruction: "Longueur de pied (CM)" },
            { mesure: "Pointure", instruction: "Pointure (EUR)" },
            { mesure: "Circonférence cou-de-pied", instruction: "Mesurer la circonférence du cou-de-pied" },
            { mesure: "Circonférence mollet", instruction: "Mesurer la circonférence du mollet 25 mm en-dessous de la tête de la fibula" }
        ]
    };

    const regionGroups = {
        "RACHIS": ["DOS", "COU"],
        "MEMBRE SUPÉRIEUR": ["ÉPAULE", "COUDE", "MAIN & POIGNET"],
        "MEMBRE INFÉRIEUR": ["HANCHE", "GENOU", "CHEVILLE & PIED"]
    };

    const applicationsForRegion = useMemo(() => {
        if (!selectedRegion) {
            const apps = new Set();
            Object.values(data).forEach(region => {
                Object.keys(region).forEach(app => apps.add(app));
            });
            return Array.from(apps).sort();
        } else {
            return Object.keys(data[selectedRegion] || {}).sort();
        }
    }, [selectedRegion]);

    const filteredData = useMemo(() => {
        let results = [];

        Object.entries(data).forEach(([region, applications]) => {
            if (selectedRegion && region !== selectedRegion) return;

            Object.entries(applications).forEach(([app, ortheses]) => {
                if (selectedApplication && app !== selectedApplication) return;

                const orthesesList = ortheses.join(', ');
                const searchLower = searchTerm.toLowerCase();

                if (!searchTerm ||
                    orthesesList.toLowerCase().includes(searchLower) ||
                    app.toLowerCase().includes(searchLower) ||
                    region.toLowerCase().includes(searchLower)) {
                    results.push({
                        region,
                        application: app,
                        ortheses: orthesesList
                    });
                }
            });
        });

        return results;
    }, [searchTerm, selectedRegion, selectedApplication]);

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedRegion('');
        setSelectedApplication('');
    };

    const openPDF = () => {
        try {
            const doc = new jsPDF('l', 'mm', 'a4');

            doc.setFontSize(18);
            doc.setTextColor(27, 67, 50);
            let title = 'ORTHÈSES THUASNE - CLASSIFICATION PAR PATHOLOGIE';
            if (selectedRegion) title += ` - ${selectedRegion}`;
            doc.text(title, 14, 15);

            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            let subtitle = `Généré le ${new Date().toLocaleDateString('fr-FR')}`;
            if (selectedApplication) subtitle += ` - Application : ${selectedApplication}`;
            if (searchTerm) subtitle += ` - Recherche : "${searchTerm}"`;
            doc.text(subtitle, 14, 22);

            const cleanText = (text) => {
                if (!text) return "-";
                return String(text).replace(/\n/g, ' ');
            };

            const tableColumn = ["Région", "Pathologie / Application", "Orthèses disponibles"];

            const tableRows = filteredData.map((item) => [
                cleanText(item.region),
                cleanText(item.application),
                cleanText(item.ortheses)
            ]);

            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 28,
                theme: 'grid',
                headStyles: {
                    fillColor: [27, 67, 50],
                    textColor: [255, 255, 255],
                    fontSize: 10,
                    fontStyle: 'bold'
                },
                styles: {
                    fontSize: 9,
                    overflow: 'linebreak',
                    font: 'helvetica',
                    cellPadding: 3
                },
                columnStyles: {
                    0: { cellWidth: 40, fontStyle: 'bold' },
                    1: { cellWidth: 70 },
                    2: { cellWidth: 152 }
                },
                alternateRowStyles: {
                    fillColor: [249, 250, 251]
                }
            });

            const pdfBlob = doc.output('blob');
            const url = URL.createObjectURL(pdfBlob);
            window.open(url, '_blank');

        } catch (error) {
            console.error("Erreur PDF:", error);
            alert("Erreur lors de la génération du PDF. Vérifiez la console.");
        }
    };

    return (
        <div className="app-container">
            <header className="main-header">
                <h1>Orthèses Thuasne</h1>
                <p>Classification par région anatomique et pathologie</p>
            </header>

            {/* Navigation Tabs */}
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '20px',
                marginBottom: '30px',
                borderBottom: '2px solid rgba(255,255,255,0.2)',
                paddingBottom: '10px'
            }}>
                <button
                    onClick={() => setActiveTab('catalogue')}
                    style={{
                        background: activeTab === 'catalogue' ? '#d8f3dc' : 'transparent',
                        color: activeTab === 'catalogue' ? '#1b4332' : '#ffffff',
                        border: 'none',
                        padding: '12px 30px',
                        borderRadius: '30px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    <Search size={18} />
                    Catalogue
                </button>
                <button
                    onClick={() => setActiveTab('mesures')}
                    style={{
                        background: activeTab === 'mesures' ? '#d8f3dc' : 'transparent',
                        color: activeTab === 'mesures' ? '#1b4332' : '#ffffff',
                        border: 'none',
                        padding: '12px 30px',
                        borderRadius: '30px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    <Ruler size={18} />
                    Prise de mesures
                </button>
            </div>

            {/* Catalogue Tab */}
            {activeTab === 'catalogue' && (
                <>
                    <section className="controls-section">
                        <div className="search-bar">
                            <Search size={20} className="icon-search" />
                            <input
                                type="text"
                                placeholder="Rechercher une orthèse, une pathologie, une région..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        cursor: 'pointer',
                                        padding: '4px',
                                        display: 'flex',
                                        alignItems: 'center'
                                    }}
                                >
                                    <X size={20} color="#2d6a4f" />
                                </button>
                            )}
                        </div>

                        <div className="filter-group">
                            <select
                                value={selectedRegion}
                                onChange={(e) => {
                                    setSelectedRegion(e.target.value);
                                    setSelectedApplication('');
                                }}
                            >
                                <option value="">Toutes les régions</option>
                                {Object.entries(regionGroups).map(([groupName, groupRegions]) => (
                                    <optgroup key={groupName} label={groupName}>
                                        {groupRegions.map(region => (
                                            <option key={region} value={region}>{region}</option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>

                            <select
                                value={selectedApplication}
                                onChange={(e) => setSelectedApplication(e.target.value)}
                            >
                                <option value="">Toutes les pathologies</option>
                                {applicationsForRegion.map(app => (
                                    <option key={app} value={app}>{app}</option>
                                ))}
                            </select>

                            <button onClick={clearFilters}>
                                <X size={16} />
                                Réinitialiser
                            </button>

                            {filteredData.length > 0 && (
                                <button onClick={openPDF} className="btn-pdf">
                                    <Download size={16} />
                                    Ouvrir PDF
                                </button>
                            )}
                        </div>
                    </section>

                    <div className="results-count">
                        <strong>{filteredData.length}</strong> pathologie{filteredData.length > 1 ? 's' : ''} trouvée{filteredData.length > 1 ? 's' : ''}
                    </div>

                    {filteredData.length === 0 ? (
                        <div className="no-results">
                            <div className="no-results-icon">🔍</div>
                            <h3>Aucun résultat trouvé</h3>
                            <p>Essayez de modifier vos critères de recherche</p>
                        </div>
                    ) : (
                        <div className="table-wrapper">
                            <table className="orthese-table">
                                <thead>
                                <tr>
                                    <th style={{ width: '20%' }}>Région</th>
                                    <th style={{ width: '30%' }}>Pathologie / Application</th>
                                    <th style={{ width: '50%' }}>Orthèses disponibles</th>
                                </tr>
                                </thead>
                                <tbody>
                                {filteredData.map((item, idx) => (
                                    <tr key={idx}>
                                        <td data-label="Région">
                                            <span className="badge-region">{item.region}</span>
                                        </td>
                                        <td data-label="Pathologie">
                                            <span className="badge-application">{item.application}</span>
                                        </td>
                                        <td data-label="Orthèses" style={{ textAlign: 'left' }}>
                                            <span className="orthese-name">{item.ortheses}</span>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}

            {/* Prise de mesures Tab */}
            {activeTab === 'mesures' && (
                <div className="table-wrapper">
                    <div style={{ padding: '30px' }}>
                        <h2 style={{
                            color: '#2d6a4f',
                            textAlign: 'center',
                            marginBottom: '40px',
                            fontSize: '2rem'
                        }}>
                            Guide de prise de mesures
                        </h2>

                        {Object.entries(mesuresData).map(([region, mesures]) => (
                            <div key={region} style={{ marginBottom: '40px' }}>
                                <h3 style={{
                                    background: 'linear-gradient(135deg, #2d6a4f 0%, #1b4332 100%)',
                                    color: 'white',
                                    padding: '15px 20px',
                                    borderRadius: '10px',
                                    marginBottom: '20px',
                                    fontSize: '1.3rem'
                                }}>
                                    {region}
                                </h3>

                                <table className="orthese-table">
                                    <thead>
                                    <tr>
                                        <th style={{ width: '30%' }}>Mesure à prendre</th>
                                        <th style={{ width: '70%' }}>Instructions</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {mesures.map((item, idx) => (
                                        <tr key={idx}>
                                            <td data-label="Mesure">
                                                <span className="badge-region">{item.mesure}</span>
                                            </td>
                                            <td data-label="Instructions" style={{ textAlign: 'left' }}>
                                                <span className="orthese-name">{item.instruction}</span>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrthesesThuasne;