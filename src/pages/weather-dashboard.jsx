import {
    useForecastQuery,
    useReverseGeocodeQuery,
    useWeatherQuery,
  } from "@/hooks/use-weather";
  import { CurrentWeather } from "../components/current-weather";
  import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
  import { Button } from "../components/ui/button";
  import { MapPin, AlertTriangle, RefreshCw } from "lucide-react";
  import { useGeolocation } from "@/hooks/use-geolocation";
  import { WeatherDetails } from "../components/weather-details";
  import { WeatherForecast } from "../components/weather-forecast";
  import { HourlyTemperature } from "../components/hourly-temprature";
  import WeatherSkeleton from "../components/loading-skeleton";
  import { FavoriteCities } from "@/components/favorite-cities";
  
  export function WeatherDashboard() {
    const {
      coordinates,
      error: locationError,
      isLoading: locationLoading,
      getLocation,
    } = useGeolocation();
  
    const weatherQuery = useWeatherQuery(coordinates);
    const forecastQuery = useForecastQuery(coordinates);
    const locationQuery = useReverseGeocodeQuery(coordinates);
  
    const handleRefresh = () => {
      getLocation();
      if (coordinates) {
        weatherQuery.refetch();
        forecastQuery.refetch();
        locationQuery.refetch();
      }
    };
  
    if (locationLoading) {
      return <WeatherSkeleton />;
    }
  
    if (locationError) {
      return (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Location Error</AlertTitle>
          <AlertDescription className="flex flex-col gap-4">
            <p>{locationError}</p>
            <Button variant="outline" onClick={getLocation} className="w-fit">
              <MapPin className="mr-2 h-4 w-4" />
              Enable Location
            </Button>
          </AlertDescription>
        </Alert>
      );
    }
  
    if (!coordinates) {
      return (
        <Alert>
          <MapPin className="h-4 w-4" />
          <AlertTitle>Location Required</AlertTitle>
          <AlertDescription className="flex flex-col gap-4">
            <p>Please enable location access to see your local weather.</p>
            <Button variant="outline" onClick={getLocation} className="w-fit">
              <MapPin className="mr-2 h-4 w-4" />
              Enable Location
            </Button>
          </AlertDescription>
        </Alert>
      );
    }
  
    const locationName = locationQuery.data?.[0];
  
    if (weatherQuery.error || forecastQuery.error) {
      return (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription className="flex flex-col gap-4">
            <p>Failed to fetch weather data. Please try again.</p>
            <Button variant="outline" onClick={handleRefresh} className="w-fit">
              <RefreshCw className="mr-2 h-4 w-4" />
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      );
    }
  
    if (!weatherQuery.data || !forecastQuery.data) {
      return <WeatherSkeleton />;
    }
  
    return (
      <div className="space-y-6">
        <FavoriteCities />
        
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight hidden">Overview</h2>
             <Button
            variant="outline"
            size="icon"
            onClick={handleRefresh}
            className="ml-auto"
            disabled={weatherQuery.isFetching || forecastQuery.isFetching}
          >
            <RefreshCw
              className={`h-4 w-4 ${
                weatherQuery.isFetching ? "animate-spin" : ""
              }`}
            />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-6">
                 <CurrentWeather
                    data={weatherQuery.data}
                    locationName={locationName}
                />
            </div>
            
            <div className="lg:col-span-5 space-y-6">
                 <HourlyTemperature data={forecastQuery.data} />
                 <WeatherDetails data={weatherQuery.data} />
            </div>

             <div className="lg:col-span-3">
                <WeatherForecast data={forecastQuery.data} />
            </div>
        </div>
      </div>
    );
  }
