package deney.ornek;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

// Biçim örneği. Her deney, tahminini bir assertion olarak yazdığın bir testtir.
// Test kırmızıysa tahminin yanlıştır: önce nedenini bul, sonra tahmini düzelt.
class MutlakDegerTest {

    @Test
    void enKucukIntinMutlakDegeri() {
        // Tahmin: Math.abs her zaman negatif olmayan bir sayı döndürür.
        int sonuc = Math.abs(Integer.MIN_VALUE);

        // Gözlem: int'te +2147483648 yok. Tümleyen alınınca taşar ve aynı sayıya döner.
        assertThat(sonuc).isEqualTo(Integer.MIN_VALUE);
        assertThat(sonuc).isNegative();
    }

    @Test
    void tasmayiYakalayanSurum() {
        // Math.absExact taşmayı sessizce yutmaz, istisna atar.
        assertThatThrownBy(() -> Math.absExact(Integer.MIN_VALUE))
            .isInstanceOf(ArithmeticException.class);
    }
}
