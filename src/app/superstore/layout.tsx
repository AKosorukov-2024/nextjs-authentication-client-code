import Link from "next/link";
import styles from "../page.module.css";
import { logout } from '../auth/auth';

export default function Layout({ children }) {
    return (
        <div>
            <table className={styles.table}>
                <tbody>
                    <tr>
                        <td colSpan={3} className={styles.apptitle}>
                            React & Next.JS
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={3} className={styles.apptitle}>
                            <nav>
                                <Link className="nav-link" href="/superstore/products">
                                    Products
                                </Link>
                            </nav>
                        </td>
                    </tr>
                    <tr>
                        <td className={styles.buttonContainerFlex}>
                            <Link href="/superstore/computers" className={styles.button}>
                                <button className={styles.button}>Computers</button>
                            </Link>
                            <Link href="/superstore/cars" className={styles.button}>
                                <button className={styles.button}>Cars</button>
                            </Link>
                            <Link href="/superstore/cafeteria" className={styles.button}>
                                <button className={styles.button}>Cafeteria</button>
                            </Link>
                        </td >
                    </tr >
                    <tr>
                        <td className={styles.apptitle}>
                            <form action={logout}>
                                <button className="nav-link">Logout</button>
                            </form>
                        </td>
                    </tr>
                </tbody>
            </table >
            <main>{children}</main>
        </div>
    );
}
