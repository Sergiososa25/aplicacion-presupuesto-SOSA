const ingresos = [
    new Ingreso('Salario', 2000),
    new Ingreso('Venta coche', 1500)
];

const egresos = [
    new Egreso('Renta', 900),
    new Egreso('Ropa', 400)
];

const cargarApp = () => {
    cargarCabecero();
};

const totalIngresos = () => {
    let totalIngreso = 0;
    for (let ingreso of ingresos) {
        totalIngreso += ingreso.valor;
    }
    return totalIngreso;
};

const totalEgresos = () => {
    let totalEgreso = 0;
    for (let egreso of egresos) {
        totalEgreso += egreso.valor;
    }
    return totalEgreso;
};

const cargarCabecero = () => {
    let presupuesto = totalIngresos() - totalEgresos();
    let porcentajeEgreso = totalEgresos() / totalIngresos();
    
    document.querySelector('.presupuesto_valor').innerHTML = formatoMoneda(presupuesto);
    document.querySelector('.presupuesto_ingreso--valor').innerHTML = formatoMoneda(totalIngresos());
    document.querySelector('.presupuesto_egreso--valor').innerHTML = formatoMoneda(totalEgresos());
    document.querySelector('.presupuesto_egreso--porcentaje').innerHTML = formatoPorcentaje(porcentajeEgreso);
};

const formatoMoneda = (valor) => {
    return valor.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 });
};

const formatoPorcentaje = (valor) => {
    return valor.toLocaleString('es-MX', { style: 'percent', minimumFractionDigits: 2 });
};

cargarApp();