import Card from '@mui/material/Card';
import "./InfoBox.css";
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({info}){
    const INIT_URL = "https://images.unsplash.com/photo-1706696951930-6bc6258767b0?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN1bW1lciUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
    const HOT_URL ="https://images.unsplash.com/photo-1525490829609-d166ddb58678?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90JTIwd2VhdGhlciUyMHN1biUyMGFuZCUyMHNreXxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL="https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";   

    const RAIN_URL="https://images.unsplash.com/photo-1620385019253-b051a26048ce?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbiUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

  


   
    return(
        <div className="InfoBox">
             
             
            <div className='cardContainer'>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                sx={{ height: 140 }}
                image={
                  info.humidity>80
                  ?RAIN_URL
                  :info.temp>15
                  ?HOT_URL
                  :COLD_URL
                }
                 title="green iguana"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                {info.city}{
                  info.humidity>80
                  ?<ThunderstormIcon/>
                  :info.temp>15
                  ?< SunnyIcon/>
                  :<AcUnitIcon/>
                }
                </Typography>
               <Typography variant="body2"  color='text.secondary' component={"span"} >
               <p>Temperature={info.temp}&deg;C</p>
               <p>Humidity = {info.humidity}</p>
               <p>Min Temp = {info.tempMin}&deg;C</p>
               <p>Max Temp = {info.tempMax}&deg;C</p>
                <p>The weather can be describe as<i>{info.weather}</i>and feels like {info.feelslike}&deg;C</p>
              </Typography>
            </CardContent>
   
           </Card>
      </div>

        </div>
    );
}