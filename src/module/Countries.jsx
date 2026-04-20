import React, { useState, useEffect, useMemo } from 'react';
import { Container, UncontrolledTooltip, Card, CardBody, CardTitle, CardText, Col, Row, Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';

export function Countries() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [countries, setCountries] = useState([]);
  const [error, setError] = useState(null);
  
 
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);


  const fetchCountries = async () => {
    try {
      setLoading(true); 
      setError(null);

      const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,capital,region,cca3,continents");
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      setCountries(data);
    
    } catch (e) {
      setError("Error loading countries");
      setCountries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const sortedCountries = useMemo(() => {
    const sorted = [...countries];
    
    if (sortBy === 'name') {
      sorted.sort((a, b) => {
        return sortOrder === 'asc' 
          ? a.name.common.localeCompare(b.name.common)
          : b.name.common.localeCompare(a.name.common);
      });
    } else if (sortBy === 'population') {
      sorted.sort((a, b) => {
        const popA = a.population || 0;
        const popB = b.population || 0;
        return sortOrder === 'asc' ? popA - popB : popB - popA;
      });
    }
    
    return sorted;
  }, [countries, sortBy, sortOrder]);

  const getSortLabel = () => {
    const field = sortBy === 'name' ? t('Training|Name') : t('Training|Population');
    const order = sortOrder === 'asc' ? '↑' : '↓';
    return `${field} ${order}`;
  };

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <p className="mt-2">{t("Loading countries...")}</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5 text-center">
        <p className="text-danger">{error}</p>
      </Container>
    );
  }

  return (
    <div>
      <Container className="d-flex justify-content-between align-items-center mb-3">
        
        <h4>{t('Training|Countries list')}</h4>
  
        <Dropdown 
          isOpen={sortDropdownOpen} 
          toggle={() => setSortDropdownOpen(!sortDropdownOpen)}
        >
          <DropdownToggle color="primary" size="sm" caret>
            {t("Training|Sort by")}: {getSortLabel()}
          </DropdownToggle>
          <DropdownMenu>
            <DropdownItem onClick={() => handleSort('name')}>
              {t("Training|Name")} {sortBy === 'name' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
            </DropdownItem>
            <DropdownItem onClick={() => handleSort('population')}>
              {t("Training|Population")} {sortBy === 'population' && (sortOrder === 'asc' ? ' ↑' : ' ↓')}
            </DropdownItem>
         
          </DropdownMenu>
        </Dropdown>
      </Container>
      
      <Container className='d-flex flex-row mb-3 flex-wrap align-items-center justify-content-center'>
        {sortedCountries.map((country) => (
          <Col
            key={country.cca3} 
            xs={12} sm={6} md={4} lg={3} 
            className="mb-4"
          >
            <Card 
              onClick={() => navigate(`/country/${country.name.common}`)}  
              className="m-2"
              style={{ cursor: 'pointer' }}
            >
              <img 
                src={country.flags.svg} 
                alt={`Flag of ${country.name.common}`}
                style={{ height: '150px', objectFit: 'cover' }}
                className="card-img-top"
              />
              <CardBody>
                <CardTitle tag="h5">
                  <span id={`tooltip-${country.cca3}`}>
                    {country.name.common}
                  </span>
          
                </CardTitle>
                <CardText>
                  <small>
                    <strong>{t("Training|Population")}:</strong>{' '}
                    {country.population?.toLocaleString() || '—'}
                  </small>
                </CardText>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Container>
    </div>
  );
}