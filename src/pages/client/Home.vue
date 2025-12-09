<script setup>
const products = [
    {
        id: 1,
        name: "Product 1",
        description: "This is product 1",
        image: "https://i.pinimg.com/736x/8a/3e/ef/8a3eeffd8e8311e24c4f2bae68d57434.jpg"
    },
    {
        id: 2,
        name: "Product 2",
        description: "This is product 2",
        image: "https://i.pinimg.com/1200x/b2/2b/4c/b22b4c4341dc0514ba5126c917839ba7.jpg"
    },
    {
        id: 3,
        name: "Product 3",
        description: "This is product 3",
        image: "https://i.pinimg.com/736x/ab/c8/06/abc80650578ef473de92a69aae13c342.jpg"
    },
    {
        id: 4,
        name: "Product 4",
        description: "This is product 4",
        image: "https://i.pinimg.com/736x/9f/f8/d4/9ff8d46793a445dbf8781756aed736f4.jpg"
    },
    {
        id: 5,
        name: "Product 5",
        description: "This is product 5",
        image: "https://i.pinimg.com/736x/8a/3e/ef/8a3eeffd8e8311e24c4f2bae68d57434.jpg"
    },
    {
        id: 6,
        name: "Product 6",
        description: "This is product 6",
        image: "https://i.pinimg.com/1200x/b2/2b/4c/b22b4c4341dc0514ba5126c917839ba7.jpg"
    },
    {
        id: 7,
        name: "Product 7",
        description: "This is product 7",
        image: "https://i.pinimg.com/736x/ab/c8/06/abc80650578ef473de92a69aae13c342.jpg"
    },
    {
        id: 8,
        name: "Product 8",
        description: "This is product 8",
        image: "https://i.pinimg.com/736x/9f/f8/d4/9ff8d46793a445dbf8781756aed736f4.jpg"
    },
]
</script>
<template>
    <div class="align-items-center d-flex justify-content-between mt-4">
        <h4>FEATURED PRODUCTS</h4>
        <button class="btn btn-outline-success">View All</button>
    </div>
    <div class="row">
        <div v-for="item in products" class="col-lg-3 col-md-6">
            <div class="card">
                <img :src="item.image" class="card-img-top"
                    alt="...">
                <div class="card-body">
                    <h5 class="card-title">{{ item.name }}</h5>
                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the
                        card's content.</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        </div>
    </div>
</template>