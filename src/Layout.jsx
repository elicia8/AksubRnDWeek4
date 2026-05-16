import Navbar from "./Navbar";
import "./Layout.css"
import Button from "./Button";

export default function Layout({ children }) {
    return (
        <>
            <header>
                <div className="overlay"></div>
                <div className="content">
                    <Navbar />
                    <div className="title">
                        <h1>Your One-Stop Shop for Everyday Essentials and Unique Finds.</h1>
                        <p>
                            Explore a seamless shopping experience with fast delivery, exceptional customer service, and exclusive deals that make every purchase worthwhile. Shop smart, shop easy, shop with ShopSphere!
                        </p>
                    </div>
                    <div className="button-group">
                        <div className="buttons">
                            <Button title="Categories" backgroundColor="white" color="black" borderColor="white" />
                            <Button title="Men * Women * Accessories * Sale" backgroundColor="rgba(255, 255, 255, 0.25)" color="white" borderColor="white" />
                        </div>
                        <Button title="Contact Us" backgroundColor="white" color="black" borderColor="white" />
                    </div>
                </div>
            </header>
            <main>
                {children}
            </main>
        </>
    )
}