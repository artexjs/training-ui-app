import React, { useState, useEffect } from 'react';
import { Container, Spinner, Card , Button} from 'reactstrap';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
export function Country(props) {
    const { t } = useTranslation(); 
     const navigate = useNavigate();
    const [country, setCountry] = useState(null);
    const [loading, setLoading] = useState(true);  
    const [error, setError] = useState(null);      
   
    const hash = window.location.hash;
    const name = hash.split('/').pop();

    useEffect(() => {
        const fetchCountryDetail = async () => {
            try {
                setLoading(true);
                setError(null);
                
                if (!name || name === 'country') {
                    setError(t("No valid name provided"));
                    setLoading(false);
                    return;
                }
                
                const response = await axios.get(`https://restcountries.com/v3.1/name/${name}`);
                
                if (response.data && response.data[0]) {
                    setCountry(response.data[0]);
                } else {
                    setError(t("Country not found"));
                }
                
            } catch (err) {
                console.error("Error fetching country:", err);
                setError(t("Failed to load country details"));
            } finally {
                setLoading(false);
            }
        };

        fetchCountryDetail();
    }, [name, t]); 

  const goBack = () => {
        navigate('/countries');  
    };

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner color="primary" />
            </Container>
        );
    }
    
    if (error) {
        return (
            <Container className="mt-5">
                <h3 className="text-danger">{error}</h3>
            </Container>
        );
    }
    
    if (!country) {
        return null;
    }

 
    return (
        <Container className="mt-5">
             <Button color="primary" outline onClick={goBack} className='mt-4 '>
                        <i className="bi bi-arrow-left me-2"></i>
                        {t('Training|Back to List')}
                    </Button>
        <Card className="p-5 shadow-sm border-0 rounded-4" style={{ maxWidth: '400px', margin: '0 auto' }}>
            <div className=" mb-4">
            <img 
                src={country.flags?.svg} 
                alt={`Flag of ${country.name?.common}`}
                style={{ width: '100%', maxWidth: '300px', height: 'auto'  }}
            />
            </div>
            
            <h1 className="mb-4" >
            {country.name?.common}
            </h1>
            
            <div className="pt-4">
            <div className="d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted">  {t("Training|Capital")}</span>
                <span className="fw-medium">{country.capital?.[0] || '—'}</span>
            </div>
            <div className="d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted">{t("Training|Population")}</span>
                <span className="fw-medium">{country.population?.toLocaleString() || '—'}</span>
            </div>
            <div className="d-flex justify-content-between py-2 border-bottom">
                <span className="text-muted">{t("Training|Region")}</span>
                <span className="fw-medium">{country.region || '—'}</span>
            </div>
            </div>
        </Card>
            
        </Container>
    );
}