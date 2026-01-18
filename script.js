function renderButton(containerId, price, itemName) {
        paypal.Buttons({
            createOrder: function(data, actions) {
                // Check if user selected time
                const date = document.getElementById('pickup-date').value;
                const time = document.getElementById('pickup-time').value;

                if (!date || !time) {
                    alert("Please select a pickup date and time first!");
                    return;
                }

                return actions.order.create({
                    purchase_units: [{ amount: { value: price }, description: itemName }]
                });
            },
            onApprove: function(data, actions) {
                return actions.order.capture().then(function(details) {
                    submitOrderEmail(itemName);
                });
            }
        }).render(containerId);
    }

    function submitOrderEmail(itemName) {
        // 1. Fill the hidden form with pickup data
        document.getElementById('form-item').value = itemName;
        document.getElementById('form-date').value = document.getElementById('pickup-date').value;
        document.getElementById('form-time').value = document.getElementById('pickup-time').value;

        // 2. Submit the form to Formspree
        const form = document.getElementById('email-form');
        const data = new FormData(form);

        fetch(form.action, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        }).then(response => {
            // 3. Show the success message to user
            document.getElementById('confirmation-overlay').style.display = 'flex';
        });
    }

    renderButton('#paypal-button-container-1', '12.99', 'The Classic');
    renderButton('#paypal-button-container-2', '14.99', 'The Heat Wave');
    renderButton('#paypal-button-container-3', '12.00', 'BALLZ MEAL');