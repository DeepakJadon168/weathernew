import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({info}){

    const INIT_URL="https://media.istockphoto.com/id/862692714/photo/storm-ophelia-reaching-the-south-east-coast-of-cornwall-uk.webp?a=1&s=612x612&w=0&k=20&c=5K9tFNgaEHc4GJhiUBMooBHKIgGNK10_tBHLBKkcnB4=";
    const HOT_URL="https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SE9UJTIwV0VBVEhFUnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL="https://images.unsplash.com/photo-1674407866481-a39b2239f771?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Q09MRCUyMFdFQVRIRVJ8ZW58MHx8MHx8fDA%3D";
    const RAIN_URL="https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8UkFJTiUyMFdFQVRIRVJ8ZW58MHx8MHx8fDA%3D";
  

    return(
       <div className="InfoBox" >
        
  <div className='cardcontainer'> 
     <Card sx={{ maxWidth: 345 }}>
      <CardMedia 
        sx={{ height: 140,  }}
        image={
                info.humidity > 80 
                ? RAIN_URL
                : info.temp>15 
                ? HOT_URL 
                :COLD_URL 
              }
        title="green iguana"
      />
      <CardContent >
        <Typography gutterBottom variant="h5" component="div" textAlign={'center'} >
          {info.city}{
             info.humidity > 80 
                ? <ThunderstormIcon/>
                : info.temp>15 
                ? <SunnyIcon/>
                :<AcUnitIcon/>
          }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', textAlign:"center" }} component={"span"}>
          <p>Temperature={info.temp}&deg;C </p>
          <p>Humidity={info.humidity}&deg;C </p>
          <p>TempMax{info.tempMax}&deg;C </p>
          <p>TempMin={info.tempMin}&deg;C</p>
          <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelslike}</p>
        </Typography>
        </CardContent>
      </Card>
    </div>
       </div>
    )
}