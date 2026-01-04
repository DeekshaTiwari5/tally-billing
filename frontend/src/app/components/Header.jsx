import Image from 'next/image';
import logo from '../../../public/Tally-logo.png'; 
import './Header.css';


const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Image src={logo} alt="Tally Logo" width={150} height={50} />
        </div>
        <div className="options">
            <ul>
                <li>Company</li>
                <li>Date</li>
                <li>Exchange</li>
                <li>Import</li>
                <li>Export</li>
                <li>Share</li>
                <li>Print</li>
            </ul>
        </div>
      </div>
      <div className="company"><h5>S.S.ENTERPRISE</h5></div>
    </header>
  );
};

export default Header;
