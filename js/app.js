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
const formatoMoneda = (valor) => {
    return valor.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
};

const formatoPorcentaje = (valor) => {
    return valor.toLocaleString('es-MX', { style: 'percent', minimumFractionDigits: 2 });
};
const cargarCabecero = () => {
    let presupuesto = totalIngresos() - totalEgresos();
    let porcentajeEgreso = totalEgresos() / totalIngresos();
    
    document.querySelector('.presupuesto_valor').innerHTML = formatoMoneda(presupuesto);
    document.querySelector('.presupuesto_ingreso--valor').innerHTML = formatoMoneda(totalIngresos());
    document.querySelector('.presupuesto_egreso--valor').innerHTML = formatoMoneda(totalEgresos());
    document.querySelector('.presupuesto_egreso--porcentaje').innerHTML = formatoPorcentaje(porcentajeEgreso);
};
const cargarApp = () => {
    cargarCabecero();
};

cargarApp();