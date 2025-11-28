import { useEffect, useState } from "react";
import { Card, Button, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CitiesWeather = function (props) {
  const navigate = useNavigate();
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${props.city},IT`;
  const token = "&appid=05af93c9cfa4749f2b9157e7de053e1c&units=metric";
  const [minTemp, setMinTemp] = useState(0);
  const [maxTemp, setMaxTemp] = useState(0);
  const [sky, setSky] = useState("");
  const [name, setName] = useState("");
  const fetchWeather = () => {
    fetch(URL + token)
      .then((res) => {
        return res.json();
      })
      .then((array) => {
        setMinTemp(array.main.temp_min);
        setMaxTemp(array.main.temp_max);
        setSky(array.weather[0].main);
        setName(array.name);
      })
      .catch((err) => {
        throw new Error("Errore", err);
      });
  };
  useEffect(() => {
    fetchWeather();
  }, []);
  return (
    <Col>
      <Card className="h-100">
        <Card.Img variant="top" src={props.img} className="img-fluid h-100" />
        <Card.Body>
          <Card.Title>{props.city}</Card.Title>
          <Card.Text>Temperatura minima: {Math.floor(minTemp)} °C</Card.Text>
          <Card.Text>Temperatura massima: {Math.floor(maxTemp)} °C</Card.Text>
          <Card.Text>Cielo: {sky}</Card.Text>
          <Button
            variant="primary"
            onClick={() => {
              navigate(`/details/${name}`);
            }}
          >
            Dettagli
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
};
export default CitiesWeather;
