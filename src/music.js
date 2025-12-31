
const showStartModal = (onStart) => {
    const showModal = () => {
        Swal.fire({
            title: 'Welcome...',
            text: 'Please turn up your volume for the best experience! 🎵',
            showCancelButton: false,
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'Start',
            allowOutsideClick: false,
            allowEscapeKey: false,
            didOpen: () => {
                const audio = document.querySelector('.song');
                if (audio.readyState < 4) {
                    Swal.update({ confirmButtonText: 'Loading music...' });
                    Swal.showLoading();
                    audio.addEventListener('canplaythrough', () => {
                        Swal.update({ confirmButtonText: 'Start' });
                        Swal.hideLoading();
                    }, { once: true });
                }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                document.querySelector('.song').play();
                onStart();
            }
        });
    };

    if (document.readyState === 'complete') {
        showModal();
    } else {
        window.addEventListener('load', showModal);
    }
}
