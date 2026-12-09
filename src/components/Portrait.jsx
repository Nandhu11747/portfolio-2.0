// Portrait frame. Until a real photo exists it shows an elegant placeholder.
// To use your photo: drop a file named portrait.jpg / .jpeg / .png / .webp into src/assets/.
const found = import.meta.glob('../assets/portrait.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});
const photo = Object.values(found)[0];

export default function Portrait({ variant = 'hero' }) {
  return (
    <figure className={`portrait portrait--${variant}`}>
      <div className="portrait__frame">
        {photo ? (
          <img src={photo} alt="Portrait of Nandagopal R." loading="eager" decoding="async" />
        ) : (
          <div className="portrait__placeholder" role="img" aria-label="Portrait placeholder — photograph coming soon">
            <span className="portrait__initial" aria-hidden="true">N</span>
            <span className="portrait__caption">Photograph coming soon</span>
          </div>
        )}
      </div>
    </figure>
  );
}
