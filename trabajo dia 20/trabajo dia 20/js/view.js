const carListView = {
    init() {
        this.carListElem = document.getElementById('car-list');
        this.render();
    },

    render() {
        const cars = controller.getCars();
        this.carListElem.innerHTML = '';

        cars.forEach((car) => {
            const elem = document.createElement('li');
            elem.className = 'list-group-item d-flex justify-content-between align-items-center';
            elem.style.cursor = 'pointer';
            elem.textContent = car.name;

            // Al hacer clic en el nombre, cambiamos el carro actual
            elem.addEventListener('click', () => {
                controller.setCurrentCar(car);
                carView.render();
            });

            this.carListElem.appendChild(elem);
        });
    }
};

const carView = {
    init() {
        this.carNameElem = document.getElementById('car-name');
        this.carImageElem = document.getElementById('car-img');
        this.countElem = document.getElementById('car-count');

        // Al hacer clic en la imagen, sumamos +1
        this.carImageElem.addEventListener('click', () => {
            controller.incrementCounter();
        });

        this.render();
    },

    render() {
        const currentCar = controller.getCurrentCar();
        this.countElem.textContent = currentCar.clickCount;
        this.carNameElem.textContent = currentCar.name;
        this.carImageElem.src = currentCar.imgSrc;
    }
};