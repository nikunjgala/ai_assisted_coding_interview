package brex.interview.dto;

public class DeliveryEstimationDto {
    private String min;
    private String max;
    private boolean providerGivesEstimate;

    public DeliveryEstimationDto() {}

    public DeliveryEstimationDto(String min, String max, boolean providerGivesEstimate) {
        this.min = min;
        this.max = max;
        this.providerGivesEstimate = providerGivesEstimate;
    }

    public String getMin() {
        return min;
    }

    public void setMin(String min) {
        this.min = min;
    }

    public String getMax() {
        return max;
    }

    public void setMax(String max) {
        this.max = max;
    }

    public boolean isProviderGivesEstimate() {
        return providerGivesEstimate;
    }

    public void setProviderGivesEstimate(boolean providerGivesEstimate) {
        this.providerGivesEstimate = providerGivesEstimate;
    }
}
