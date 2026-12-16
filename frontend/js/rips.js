// ============ jsonrips papa ============
function generarJSONRips() {
    const getVal = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : "";
    };

    // organizar Departamento mas municipio  
    const dept = getVal("v-dp").padStart(2, "0");
    const muni = getVal("v-mp").padStart(3, "0");
    const codMunicipioResidencia = `${dept}${muni}`;

    const fechaIngreso = getVal("med-fi");
    const horaIngreso = getVal("med-hi") || "00:00";
    const fechaInicioAtencion = fechaIngreso ? `${fechaIngreso} ${horaIngreso}` : "";


    const vrServicioRaw = getVal("amp-vmed");
    const vrServicioNum = vrServicioRaw ? Number(vrServicioRaw) : 0;

    //estructura del json chill
    const ripsJSON = {
        "numDocumentoIdObligado": "901273698",
        "numFactura": getVal("a-factura") || null,
        "tipoNota": "",
        "numNota": "",
        "usuarios": [
            {
                "tipoDocumentoIdentificacion": getVal("v-td") || "CC",
                "numDocumentoIdentificacion": getVal("v-nd"),
                "tipoUsuario": "10",
                "fechaNacimiento": getVal("v-fn"),
                "codSexo": getVal("v-sx") || "M",
                "codPaisResidencia": "170",
                "codMunicipioResidencia": codMunicipioResidencia,
                "codZonaTerritorialResidencia": getVal("ev-zo") === "U" ? "01" : "02",
                "incapacidad": "NO",
                "codPaisOrigen": "170",
                "consecutivo": 1,
                "servicios": {
                    "consultas": [
                        {
                            "codPrestador": "052661866301",
                            "fechaInicioAtencion": fechaInicioAtencion,
                            "numAutorizacion": null,
                            "codConsulta": "890280",
                            "modalidadGrupoServicioTecSal": "01",
                            "grupoServicios": "01",
                            "codServicio": 105,
                            "finalidadTecnologiaSalud": "15",
                            "causaMotivoAtencion": "26",
                            "codDiagnosticoPrincipal": getVal("med-dxe"),
                            "codDiagnosticoRelacionado1": getVal("med-dxe2") || null,
                            "codDiagnosticoRelacionado2": getVal("med-dxe3") || null,
                            "codDiagnosticoRelacionado3": null,
                            "tipoDiagnosticoPrincipal": "01",
                            "tipoDocumentoIdentificacion": getVal("med-td") || "CC",
                            "numDocumentoIdentificacion": "1034309428",
                            "vrServicio": vrServicioNum,
                            "conceptoRecaudo": "05",
                            "valorPagoModerador": 0,
                            "numFEVPagoModerador": null,
                            "consecutivo": 1
                        }
                    ]
                }
            }
        ]
    };

    console.log("JSON RIPS Generado:", ripsJSON);

    //construir json papa
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(ripsJSON, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `RIPS_${ripsJSON.numFactura || 'Nuevo'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  }


    // ============ jsonrips cx mi loco ============
function generarJSONRipscx() {
    const getVal = (id) => {
        const el = document.getElementById(id);
        return el ? el.value : "";
    };

    // organizar Departamento mas municipio  
    const dept = getVal("v-dp").padStart(2, "0");
    const muni = getVal("v-mp").padStart(3, "0");
    const codMunicipioResidencia = `${dept}${muni}`;

    const fechaIngreso = getVal("med-fi");
    const horaIngreso = getVal("med-hi") || "00:00";
    const fechaInicioAtencion = fechaIngreso ? `${fechaIngreso} ${horaIngreso}` : "";


    const vrServicioRaw = getVal("amp-vmed");
    const vrServicioNum = vrServicioRaw ? Number(vrServicioRaw) : 0;

    //estructura del json cx
    const ripsJSONcx = {
        "numDocumentoIdObligado": "901273698",
        "numFactura": getVal("a-factura") || null,
        "tipoNota": "",
        "numNota": "",
        "usuarios": [
            {
                "tipoDocumentoIdentificacion": getVal("v-td") || "CC",
                "numDocumentoIdentificacion": getVal("v-nd"),
                "tipoUsuario": "10",
                "fechaNacimiento": getVal("v-fn"),
                "codSexo": getVal("v-sx") || "M",
                "codPaisResidencia": "170",
                "codMunicipioResidencia": codMunicipioResidencia,
                "codZonaTerritorialResidencia": getVal("ev-zo") === "U" ? "01" : "02",
                "incapacidad": "NO",
                "codPaisOrigen": "170",
                "consecutivo": 1,
                "servicios": {
                    "procedimientos": [
                        {
                            "codPrestador": "052661866301",
                            "fechaInicioAtencion": fechaInicioAtencion,
                            "idMIPRES": null,
                            "numAutorizacion": null,
                            "codProcedimiento": getVal("codProcedimiento"),
                            "viaIngresoServicioSalud": "02",
                            "modalidadGrupoServicioTecSal": "01",
                            "grupoServicios": "01",
                            "codServicio": 339,
                            "finalidadTecnologiaSalud": "15",
                            "tipoDocumentoIdentificacion": getVal("med-td") || "CC",
                            "numDocumentoIdentificacion": "1034309428",
                            "codDiagnosticoPrincipal": getVal("med-dxe"),
                            "codDiagnosticoRelacionado": null,
                            "codComplicacion": null,
                            "vrServicio": vrServicioNum,
                            "conceptoRecaudo": "05",
                            "valorPagoModerador": 0,
                            "numFEVPagoModerador": null,
                            "consecutivo": 1
                        }
                    ]
                }
            }
        ]
    };

    console.log("JSON RIPS Generado:", ripsJSONcx);

    //construir json papa
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(ripsJSONcx, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `RIPS_${ripsJSONcx.numFactura || 'Nuevo'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}
