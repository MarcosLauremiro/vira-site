import { site } from "@/lib/config";

function DownloadIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

/** Botões das lojas. A App Store aparece como "em breve" até ter link. */
export function StoreButtons() {
  return (
    <div className="stores">
      <a className="store" href={site.playStoreUrl} target="_blank" rel="noopener noreferrer">
        <DownloadIcon />
        <span>
          <small>Disponível no</small>
          <strong>Google Play</strong>
        </span>
      </a>
      {site.appStoreUrl ? (
        <a className="store" href={site.appStoreUrl} target="_blank" rel="noopener noreferrer">
          <DownloadIcon />
          <span>
            <small>Baixar na</small>
            <strong>App Store</strong>
          </span>
        </a>
      ) : (
        <span className="store store--soon" aria-label="App Store: em breve">
          <DownloadIcon />
          <span>
            <small>Em breve na</small>
            <strong>App Store</strong>
          </span>
        </span>
      )}
    </div>
  );
}
