import { Handbag, Lightbulb, LayoutGrid, Phone} from "lucide-react";
import "./Navbar.css"
export default function Navbar() {
  const items = [
    {
      name: "Products",
      icon: Handbag,
    },
    {
      name: "Inspiration",
      icon: Lightbulb,
    },
    {
      name: "Services",
      icon: LayoutGrid,
    },
    {
      name: "Support",
      icon: Phone,
    }
  ]
  return (
    <nav>
      {items.map((item) => (
        <div key={item.name} className="item">
          <item.icon />
          <p>{item.name}</p>
        </div>
      ))}
    </nav>
  )
}