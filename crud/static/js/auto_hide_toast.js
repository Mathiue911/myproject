setTimeout(() => {
    const toastEl = document.getElementById('toast-success');

    if (toastEl) {
        const toast = bootstrap.Toast.getOrCreateInstance(toastEl);
        toast.hide();
    }
}, 3000);