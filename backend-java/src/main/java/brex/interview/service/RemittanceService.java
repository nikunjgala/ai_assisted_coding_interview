package brex.interview.service;

import brex.interview.dto.RemittanceResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

@Service
public class RemittanceService {

    private final RestTemplate restTemplate;

    public RemittanceService() {
        this.restTemplate = new RestTemplate();
    }

    public RemittanceResponse compareRates(String sourceCurrency, String targetCurrency, double amount) {
        String url = UriComponentsBuilder.fromHttpUrl("https://api.wise.com/v4/comparisons")
                .queryParam("sourceCurrency", sourceCurrency)
                .queryParam("targetCurrency", targetCurrency)
                .queryParam("sendAmount", amount)
                .toUriString();

        try {
            return restTemplate.getForObject(url, RemittanceResponse.class);
        } catch (Exception e) {
            // Log exception or handle fallback
            throw new RuntimeException("Failed to fetch remittance comparison data from Wise API", e);
        }
    }
}
