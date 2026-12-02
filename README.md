## Nombre del e-commerce:

E-commerce - Tecnología

## Descripción:

E-commerce donde se mostrarán artículos relacionados a la tecnología

## Tecnologías utilizadas:

- React
- Javascript

## Pasos para ejecutar el proyecto localmente

1 - Clonar el repositorio

```bash
  git clone https://github.com/GitRepoFabi/Coderhouse-Diplomatura-React
```

2 - Ir al directorio del proyecto

```bash
  cd Coderhouse-Diplomatura-React
```

3 - Instala las dependencias

```bash
  npm install
```

4 - Iniciar el servidor

```bash
  npm run dev
```

## Componentes agregados en Pre-Entrega 2:

- Navbar: Contiene el logo, las categorìas y la incorporación del elemento CardWidget (muestra el carrito de compras con el número de elementos)
- CardWidget: Muestra el ícono del carrito junto con el valor de los elementos del mismo.
- ItemListContainter: Despliega el mensaje enviado por props.

## Componentes y archivos agregados en Pre-entrega 3:

- **ItemListContainer:** Componente contenedor que maneja el ciclo de vida y los estados (`useState`, `useEffect`) para la carga de productos y el estado de espera (`loading`).
- **ItemList:** Componente de presentación encargado de iterar y mapear el array de productos renderizando cada `ProductCard` con su correspondiente `key`.
- **ProductCard:** Componente de presentación individual que muestra la información de cada producto (imagen, nombre, descripción, precio y stock).
- **Spinner:** Componente visual para mostrar el estado de carga mientras se resuelve la petición asíncrona.
- **mock/asyncMock.js:** Módulo que contiene el mock de datos (array de productos) y exporta la función `getProducts`, la cual retorna una `Promise` que resuelve los datos con un retraso de 2 segundos mediante `setTimeout`.

## Componentes y archivos agregados en Pre-entrega 4:

- **ItemCount:** Componente contador del producto
- **ItemDetailContainer:** Componente contenedor que maneja el ciclo de vida y los estados (`useState`, `useEffect`) para la carga de 1 producto específico.
- **ItemDetail:** Componente de presentación encargado de mapear el array de producto renderizando las prop's solicitadas

## Componente agregado en Pre-entrega 5:

- **NotFound:** Componente para ruta no existente
  
## Lógica agregada en Pre-entrega 5:

```src/App.jsx```: Se agregó librería react-router-dom para manejo de rutas en sustitución de los link's tradicionales.
El archivo quedó modificado de la siguiente manera:

```react
<BrowserRouter>
  <NavBar />
  <Routes>
    <Route
      path="/"
      element={<ItemListContainer greeting="Bienvenidos | Tecno Store" />}
    />
    <Route path="/category/:id" element={<ItemListContainer />} />
    <Route path="/item/:id" element={<ItemDetailContainer />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>
```

```src/mock/asyncMock.js```: Se agregaron las siguientes funciones:
- **getCategoryById**: Resuelve la parte de filtrado para navegación por categoría con ID Dinámico
- **getCategories**: Para listar todas las categorías incluidas en el array de productos en el Navbar.

## Pruebas unitarias de rutas definidas:

## Ruta inicio:

<img width="1342" height="881" alt="image" src="https://github.com/user-attachments/assets/e4fab75d-c62e-424b-85f5-c8d2f441f236" />

## Ruta Category (con ID dinámico):

<img width="696" height="445" alt="image" src="https://github.com/user-attachments/assets/0529f848-0cc1-415e-a573-82e7865b262c" />

## Ruta Detalle (con ID dinámico):

<img width="672" height="342" alt="image" src="https://github.com/user-attachments/assets/16fdd370-e1e1-49b0-8d7d-732b84224e0d" />

## Ruta Error :

<img width="1327" height="247" alt="image" src="https://github.com/user-attachments/assets/51464bcb-8379-447e-a12e-d018b8c479a5" />

Como se visualiza más arriba con las pruebas unitarias, se cumple con la consigna que planteaba los siguientes puntos:

- [x] Configuración de Router: Uso correcto de BrowserRouter envolviendo la aplicación en App.jsx.
- [x] Rutas Definidas: Existencia de al menos 4 rutas: Inicio (/), Categoría (/category/:id), Detalle (/item/:id) y una ruta Error.
- [X] Funcionalidad de Links: Uso de <NavLink> o <Link /> para la navegación interna (sin recargas de página completas).
- [x] Sincronía de Datos: El catálogo de productos debe reaccionar al cambio de categoría en la URL (al cambiar el parámetro en /category/:id, el listado debe filtrarse automáticamente).
- [x] Manejo de Errores: Una ruta 404 (NotFound) para cualquier URL inexistente.

## Mapa del sitio:

```
├── public/
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── auriculares.jpeg
│   │       ├── logo.jpg
│   │       ├── mochila.webp
│   │       ├── reloj.jpg
│   │       ├── teclado.jpg
│   │       └── termo.jpg
│   ├── components/
│   │   ├── CartWidget/
│   │   │   └── CartWidget.jsx
│   │   ├── ItemCount/
│   │   │   ├── ItemCount.jsx
│   │   │   └── ItemCount.module.css
│   │   ├── ItemDetail/
│   │   │   ├── ItemDetail.jsx
│   │   │   └── ItemDetail.module.css
│   │   ├── ItemDetailContainer/
│   │   │   └── ItemDetailContainer.jsx
│   │   ├── ItemList/
│   │   │   ├── ItemList.jsx
│   │   │   └── ItemList.module.css
│   │   ├── ItemListContainer/
│   │   │   ├── ItemListContainer.jsx
│   │   │   └── ItemListContainer.module.css
│   │   ├── Navbar/
│   │   │   ├── NavBar.jsx
│   │   │   └── NavBar.module.css
│   │   ├── ProductCard/
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductCard.module.css
│   │   └── Spinner/
│   │       └── Spinner.jsx
│   ├── mock/
│   │   └── asyncMock.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```
