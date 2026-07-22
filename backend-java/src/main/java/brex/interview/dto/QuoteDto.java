package brex.interview.dto;

public class QuoteDto {
    private double rate;
    private double fee;
    private double receivedAmount;
    private DeliveryEstimationDto deliveryEstimation;
    private String dateCollected;

    public QuoteDto() {}

    public QuoteDto(double rate, double fee, double receivedAmount, DeliveryEstimationDto deliveryEstimation, String dateCollected) {
        this.rate = rate;
        this.fee = fee;
        this.receivedAmount = receivedAmount;
        this.deliveryEstimation = deliveryEstimation;
        this.dateCollected = dateCollected;
    }

    public double getRate() {
        return rate;
    }

    public void setRate(double rate) {
        this.rate = rate;
    }

    public double getFee() {
        return fee;
    }

    public void setFee(double fee) {
        this.fee = fee;
    }

    public double getReceivedAmount() {
        return receivedAmount;
    }

    public void setReceivedAmount(double receivedAmount) {
        this.receivedAmount = receivedAmount;
    }

    public DeliveryEstimationDto getDeliveryEstimation() {
        return deliveryEstimation;
    }

    public void setDeliveryEstimation(DeliveryEstimationDto deliveryEstimation) {
        this.deliveryEstimation = deliveryEstimation;
    }

    public String getDateCollected() {
        return dateCollected;
    }

    public void setDateCollected(String dateCollected) {
        this.dateCollected = dateCollected;
    }
}
