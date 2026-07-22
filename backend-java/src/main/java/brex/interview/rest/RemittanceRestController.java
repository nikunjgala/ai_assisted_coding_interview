package brex.interview.rest;

import brex.interview.dto.RemittanceResponse;
import brex.interview.service.RemittanceService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/remittance")
public class RemittanceRestController {

    private final RemittanceService remittanceService;

    public RemittanceRestController(RemittanceService remittanceService) {
        this.remittanceService = remittanceService;
    }

    @GetMapping("/compare")
    public RemittanceResponse compareRates(
            @RequestParam(defaultValue = "USD") String sourceCurrency,
            @RequestParam(defaultValue = "EUR") String targetCurrency,
            @RequestParam(defaultValue = "1000.0") double amount) {
        return remittanceService.compareRates(sourceCurrency, targetCurrency, amount);
    }
}
