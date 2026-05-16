import "./Button.css"
export default function Button({title, backgroundColor, color, borderColor}) {
    return (
        <button style={{ backgroundColor, color, borderColor }}>
            {title}
        </button>
    )
}