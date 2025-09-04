import logo from './logo.svg';
import './App.css';
import ComboBox from './Components/Autocomplete';
import { Button, Radio } from '@mui/material';
import IconLabelButtons from './Components/Button';
import CustomizedHook from './Components/Multiple';
import InputFileUpload from './Components/Upload';
import CheckboxLabels from './Components/Checkbox';
import IconCheckboxes from './Components/check';
import RowRadioButtonsGroup from './Components/Radio';
import BasicRating from './Components/Rating';
import MusicPlayerSlider from './Components/Music';
import BasicAlerts from './Components/Alert';
import AccordionUsage from './Components/Accordion';
import ResponsiveAppBar from './Components/Navbar';
import MediaCard from './Components/Card';
import BasicGrid from './Components/Grid';

function App() {
  return (
    <div className="App">
      
      <ResponsiveAppBar/>
      <ComboBox/>
      <top100Flims/>
      <CustomizedHook/>
      <IconLabelButtons/>
      <InputFileUpload/>
      <CheckboxLabels/>
      <IconCheckboxes />
      <RowRadioButtonsGroup />
      <BasicRating />
      <MusicPlayerSlider />
      <BasicAlerts />
      <AccordionUsage />
      <MediaCard />
      <BasicGrid/>

    </div>
  );
}

export default App;
