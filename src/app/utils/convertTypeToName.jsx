function convertTypeToName (bodyMetricType) {
    if (bodyMetricType === 0) {
        return "Circunferência"
    } else if (bodyMetricType === 1) {
        return "Dobra Cutânea"
    } else if (bodyMetricType === 3) {
        return "Escolha o tipo de Medida: "
    }
}

module.exports = convertTypeToName;