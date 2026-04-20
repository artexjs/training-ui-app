import React from "react";
import { Module } from "asab_webui_components";
import { TableScreen } from './TableScreen.jsx';
import { DetailScreen } from './DetailScreen.jsx';
import { Countries } from './Countries.jsx';
import { NotFoundScreen } from './NotFoundScreen.jsx';
import { CustomScreenSecond } from './CustomScreenSecond.jsx' ;
import { Country } from './Country.jsx' ;


export default class TableApplicationModule extends Module {
	constructor(app, name) {
		super(app, "TableApplicationModule");

		app.Router.addRoute({
			path: "/",
			end: false,
			name: 'Table',
			component: TableScreen,
		});
		app.Router.addRoute({
			path: "/detail/:id",
			end: false,
			name: 'Detail',
			component: DetailScreen,
		});
		app.Router.addRoute({
			path: "/detail",
			end: false,
			name: 'Detail',
			component: DetailScreen,
		});
		app.Router.addRoute({
			path: "/countries",
			end: true,
			name: 'Countries',
			component: Countries,
		});
		app.Router.addRoute({
			path: "/country/:name",
			end: true,
			name: "State",
			exact: true,
			component: Country, 

		})

		app.Router.addRoute({
			path: "*",
			name: 'Not Found',
			component: NotFoundScreen,
		});
		app.Navigation.addItem({
			name: "Table",
			icon: 'bi bi-table',
			url: "/",
		});
		CustomScreenSecond
		app.Navigation.addItem({
			name: "Countries",
			icon: 'bi bi-code-slash',
			url: "/countries",
		});

		


	}
}
