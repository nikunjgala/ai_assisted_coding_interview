package brex.interview.dto;

import java.util.List;

public class ProviderComparisonDto {
    private String name;
    private String alias;
    private String type;
    private LogosDto logos;
    private List<QuoteDto> quotes;

    public ProviderComparisonDto() {}

    public ProviderComparisonDto(String name, String alias, String type, LogosDto logos, List<QuoteDto> quotes) {
        this.name = name;
        this.alias = alias;
        this.type = type;
        this.logos = logos;
        this.quotes = quotes;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAlias() {
        return alias;
    }

    public void setAlias(String alias) {
        this.alias = alias;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public LogosDto getLogos() {
        return logos;
    }

    public void setLogos(LogosDto logos) {
        this.logos = logos;
    }

    public List<QuoteDto> getQuotes() {
        return quotes;
    }

    public void setQuotes(List<QuoteDto> quotes) {
        this.quotes = quotes;
    }
}
