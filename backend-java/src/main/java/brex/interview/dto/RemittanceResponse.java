package brex.interview.dto;

import java.util.List;

public class RemittanceResponse {
    private double amount;
    private String sourceCurrency;
    private String targetCurrency;
    private List<ProviderComparisonDto> providers;

    public RemittanceResponse() {}

    public RemittanceResponse(double amount, String sourceCurrency, String targetCurrency, List<ProviderComparisonDto> providers) {
        this.amount = amount;
        this.sourceCurrency = sourceCurrency;
        this.targetCurrency = targetCurrency;
        this.providers = providers;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public String getSourceCurrency() {
        return sourceCurrency;
    }

    public void setSourceCurrency(String sourceCurrency) {
        this.sourceCurrency = sourceCurrency;
    }

    public String getTargetCurrency() {
        return targetCurrency;
    }

    public void setTargetCurrency(String targetCurrency) {
        this.targetCurrency = targetCurrency;
    }

    public List<ProviderComparisonDto> getProviders() {
        return providers;
    }

    public void setProviders(List<ProviderComparisonDto> providers) {
        this.providers = providers;
    }
}
