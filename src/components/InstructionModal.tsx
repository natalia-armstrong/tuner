import "./InstructionModal.css";

interface Props {
  onClose: () => void;
}

export default function InstructionModal({ onClose }: Props) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Como utilizar a plataforma</h2>

        <ol className="tutorial-steps">
          <li>Clique no botão ▶️ ao lado da corda para ouvir a nota atual.</li>
          <li>Use os botões:
            <ul>
              <li>➖ / ➕ → descem ou sobem <strong>meio tom</strong>.</li>
              <li>➖➖ / ➕➕ → descem ou sobem <strong>um tom inteiro</strong>.</li>
              <li>🔄 → volta a corda para a afinação original.</li>
            </ul>
          </li>
          <li>No topo, há botões extras para <strong>subir ou descer todas as cordas</strong> em um tom.</li>
          <li>As cordas têm limites (de D2 até E5), então não será possível passar disso.</li>
        </ol>

        <button className="close-btn" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}
