console.log("Hello World");

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.buy-button');
    buttons.forEach(button => {
        button.addEventListener('click', (event) => {
            const product = event.target.getAttribute('data-product');
            const price = event.target.getAttribute('data-price');
            
            console.log('Product:', product);
            console.log('Price:', price);

            fetch('http://localhost:3000/buy', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ product, price }) 
            })
            .then(response => response.json())
            .then(data => {
                console.log('Response data:', data);
                if (data.error) {
                    alert(`Error: ${data.error}`);
                } else {
                    alert(`Purchase successful: ${data.message}. Amount left: ${data.amountLeft}`);
                }
            })
            .catch(error => {
                console.error('Error:', error);
            });
        });
    });
});
