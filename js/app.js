let egresos = {
    Renta: 900,
    Ropa: 400
};

let ingresos = {
    Quincena: 9000,
    Venta: 400
}
;const totalIngresos = () => {
    let totalIngreso = 0;
    for (let ingreso in ingresos) {
        totalIngreso += ingresos[ingreso];
    }
    return totalIngreso;
};

const totalEgresos = () => {
    let totalEgreso = 0;
    for (let egreso in egresos) {
        totalEgreso += egresos[egreso];
    }
    return totalEgreso;
};