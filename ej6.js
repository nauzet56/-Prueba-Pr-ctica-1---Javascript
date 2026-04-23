  const productos = [
            { nombre: "teclado", precio: 25, stock: 10, categoria: "informatica" },
            { nombre: "Raton",    precio: 15, stock: 0, categoria: "informatica"  },
            { nombre: "monitor",   precio: 180, stock: 4, categoria: "informatica" },
            { nombre: "silla",  precio: 90, stock: 2, categoria: "mobiliriario"  },
            { nombre: "mesa", precio: 150, stock: 0, categoria: "mobiliriario" },
            { nombre: "libreta", precio: 3, stock: 50, categoria: "papeleria" },
            { nombre: "boligrafo", precio: 1, stock: 100, categoria: "papeleria" }
        ];
        const nombreMayus =
        productos.map(p => p.nombre.toUpperCase());
        console.log(nombresMayus);



        const enStock = productos.filter(p=>p.stock > 0);
        console.log(enStock);


        const baratos = productos.filter(p=>p.categoria === "informatica && p.precio <= 50")
        .map(p=>p.nombre);
        console.log(baratos);
       



