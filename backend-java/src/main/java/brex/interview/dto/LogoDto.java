package brex.interview.dto;

import java.util.Map;

public class LogoDto {
    private String svgUrl;
    private String pngUrl;

    public LogoDto() {}

    public LogoDto(String svgUrl, String pngUrl) {
        this.svgUrl = svgUrl;
        this.pngUrl = pngUrl;
    }

    public String getSvgUrl() {
        return svgUrl;
    }

    public void setSvgUrl(String svgUrl) {
        this.svgUrl = svgUrl;
    }

    public String getPngUrl() {
        return pngUrl;
    }

    public void setPngUrl(String pngUrl) {
        this.pngUrl = pngUrl;
    }
}
