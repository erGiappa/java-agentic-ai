package service;

import ecommerceproducts.model.Prodotto;

import java.util.List;

public interface ProdottoService {

    Prodotto createProdotto(Prodotto prodotto);

    List<Prodotto> trovaTuttiProdotto(List<Prodotto> prodotto);
}
