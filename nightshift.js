const confirmBtn = document.getElementById('confirm-btn');
const confirmBtnText = document.getElementById('confirm-btn-text');
const handshakeStatus = document.getElementById('handshake-status');

if (confirmBtn && confirmBtnText && handshakeStatus) {
  confirmBtn.addEventListener('click', () => {
    const isConfirmed = confirmBtn.classList.toggle('confirmed');
    confirmBtnText.textContent = isConfirmed
      ? 'PARTECIPAZIONE CONFERMATA'
      : 'CONFERMA PARTECIPAZIONE';
    handshakeStatus.classList.toggle('hidden', !isConfirmed);
  });
}
