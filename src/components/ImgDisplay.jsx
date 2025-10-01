export default function ImgDisplay({ id, name, img }) {
    return (
        <>
            <img
                id={id}
                src={img}
                alt={name}
                style={{ height: "200px", width: "auto" }}
            />
        </>
    );
}
