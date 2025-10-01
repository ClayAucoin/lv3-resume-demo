import ImgDisplay from "./ImgDisplay.jsx";

function Card({ children }) {
  return (
    <div className="card border">
      <div className="card-body">
        <h5 className="card-title"></h5>
        {children}
      </div>
    </div>
  );
}

export default function FriendOrEnemy({ title, who }) {
  const listItems = who.map((item) => (
    <div className="col-3">
      <ImgDisplay id={item.id} name={item.name} img={item.imgUrl} />
      <br />
      {item.name}
    </div>
  ));

  return (
    <>
      <Card>
        <h3>{title}</h3>
        <div className="row">{listItems}</div>
      </Card>
    </>
  );
}
