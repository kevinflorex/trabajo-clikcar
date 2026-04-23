const controller = {
    init() {
        // Inicializamos con el primer carro de la lista
        model.currentCar = model.cars[0];
        
        // Inicializamos las vistas
        carListView.init();
        carView.init();
    },

    getCurrentCar() {
        return model.currentCar;
    },

    getCars() {
        return model.cars;
    },

    setCurrentCar(car) {
        model.currentCar = car;
    },

    incrementCounter() {
        model.currentCar.clickCount++;
        carView.render(); // Actualizamos la vista para ver el nuevo número
    }
};