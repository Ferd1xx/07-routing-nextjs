import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Andrey Zinchenko </p>
          <p>
            Contact us:&nbsp;
            <a href="mailto:zin.andr2004@gmai.com">
              zin.andr2004@gmai.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
