import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'admin-user-role-assignment': {
                        table: 'sys_user_has_role'
                        id: '73050700ba794950a500c85c56711740'
                        deleted: true
                    }
                    'agent-rating-calculator': {
                        table: 'sys_script'
                        id: 'f89bab681c314917a8280449b9dbd963'
                    }
                    'app.css': {
                        table: 'sys_ux_theme_asset'
                        id: 'b7710e09d4e54be2a0e485412b470cc3'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '9a83837097954cefb935cf20cbb9658c'
                    }
                    'components/Dashboard.css': {
                        table: 'sys_ux_theme_asset'
                        id: '21045b3e544e418783d88b11ed515e7a'
                    }
                    'components/KnowledgeBase.css': {
                        table: 'sys_ux_theme_asset'
                        id: '03b49b0413c8404b9c2776306f029f50'
                    }
                    'david-wilson-user-role': {
                        table: 'sys_user_has_role'
                        id: 'dccb227dc5f145099c6bbf61a6bf5bd8'
                        deleted: true
                    }
                    'emma-brown-agent-role': {
                        table: 'sys_user_has_role'
                        id: '0a31f39124ab492f8d21bfa54fad12fb'
                        deleted: true
                    }
                    'incident-auto-assignment': {
                        table: 'sys_script'
                        id: '013f5725dbe74140964b9e6dc29106c7'
                    }
                    'incident-helper-page': {
                        table: 'sys_ui_page'
                        id: '99f15f0ecf4c4f8d9b8c10d3648e03a8'
                    }
                    'john-smith-user-role': {
                        table: 'sys_user_has_role'
                        id: 'b3237ee9bd32429abad6874ea0e3d204'
                        deleted: true
                    }
                    'lisa-wilson-user-role': {
                        table: 'sys_user_has_role'
                        id: '89eef621e47144f4958b6a2ab9e64310'
                        deleted: true
                    }
                    'mike-davis-agent-role': {
                        table: 'sys_user_has_role'
                        id: '02ea88f45dc144d3ac193bbf4ce04ea5'
                        deleted: true
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'fee7175146ec493a9e04d02c6bd8f388'
                    }
                    'sarah-johnson-agent-role': {
                        table: 'sys_user_has_role'
                        id: 'a0f924c211df42b184e55c6360b8627e'
                        deleted: true
                    }
                    'sla-breach-tracker': {
                        table: 'sys_script'
                        id: 'c5512c1bc60144bd8a167f964717807d'
                    }
                    'src_server_agent-rating-calculator_js': {
                        table: 'sys_module'
                        id: 'f5ff3a7e98524ca08c246fb887dcfaa0'
                    }
                    'src_server_incident-auto-assignment_js': {
                        table: 'sys_module'
                        id: '8ff6b082257c42fea5c864aa0226917a'
                    }
                    'src_server_sla-breach-tracker_js': {
                        table: 'sys_module'
                        id: '6d299d22ab784c36b076f651cafc3cf2'
                    }
                    'user-david-wilson': {
                        table: 'sys_user'
                        id: 'c07b3b14623b47a7b5fc84eb78c564ff'
                    }
                    'user-emma-brown': {
                        table: 'sys_user'
                        id: 'a7fef05be0fc4c998f3091b1aac7fb6c'
                    }
                    'user-john-smith': {
                        table: 'sys_user'
                        id: '14903376f0fe49bc96f94dd684eb097d'
                    }
                    'user-lisa-wilson': {
                        table: 'sys_user'
                        id: 'b41080835c2344f989fa4a16b8bfd154'
                    }
                    'user-mike-davis': {
                        table: 'sys_user'
                        id: '72065b43ebb74aa09741e97bc18961d8'
                    }
                    'user-sarah-johnson': {
                        table: 'sys_user'
                        id: '0cb797178bc24ec0bf09bb27802d6e35'
                    }
                    'x_1599224_incident/main': {
                        table: 'sys_ux_lib_asset'
                        id: '74a2a3f0b7e64e3da4e348bd7a8bb6f1'
                    }
                    'x_1599224_incident/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: '625699ff30754c9f967356cb886dfca5'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '010af24575dc411995b3d8121020213d'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_priority'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '041cffe256304de886103573204c9f31'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_average_resolution_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '066d499256384902909965bd71426de3'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_resolved_incidents'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '0693a75751e54e6eb8161f00725e2715'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '114b65a134f34bc4bb52130ae3285c17'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_status'
                            value: 'on_track'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '150825a2351a4601a6962c810127927e'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_priority'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1b108ec296fc4225bab689703a9a4c60'
                        deleted: true
                        key: {
                            name: 'x_1599224_incident.admin'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1c390cac65594424b27add2301ba903d'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_agent'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1dc83ce8100f4bed87b157038d936327'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_priority'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1e2600ef961a4af088269cd545fcb973'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_due_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2421bbe7c7b749bc9f6d6f5f2d0697b4'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '296d40bff83b4c3abb6f8b49152cf432'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '2caa8c55aa194c809716d3e2e04f899f'
                        deleted: true
                        key: {
                            name: 'x_1599224_incident.user'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2dfd88d56f0e4985a1ffed6cebdf6c70'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_month_year'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2eb72f0d9e9940728b9b46743ece701f'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2f41a48bde1e4ee5acb8fbac63975ec3'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_rating_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '30b9568269c94589bd67c128076ecc13'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_team'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '37d7868690e64d139574555e7d0f4a48'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_priority'
                            value: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3bb03112765144bdb5d39497445a3943'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_monthly_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3fe5412e87a5418d9e8c24c982b78755'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_monthly_rating'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '437c5dc4892b4ca1965cd54c81281655'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_total_incidents'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4939c1a7e3d746848eff884302928a3b'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_breach_time'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '49a8bca4741d46138c0e3115de71d0b8'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_average_resolution_time'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e558e02d0744b58a323e8fa61f73c4b'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_total_rating'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '558b29c75ac04ff78b427060de177bd6'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_priority'
                            value: '3'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '56b5385455e5432fbd2e6a6dcd584d2a'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '59dde46d38e04cfda88040bb850d0d24'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_resolved_incidents'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5a5540735f13430681602300d0c46122'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5dd1d556996448b3b7a072419ef6ba15'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_average_rating'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '626a1122b6554740971af1867b0a865c'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_customer_satisfaction'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6bd82dfdae584845be73c333329635b1'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_monthly_rating'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6c46289135844747a6918693abda1db0'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6deb233410da47a7bf3d4672b96bc445'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7122dfe9f85142669cc3574df35aeb96'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '7302c526b4cb46d2bdf7387fb7cece48'
                        deleted: true
                        key: {
                            role: {
                                id: '8816e6ab12e4433cb27f497652356771'
                                key: {
                                    name: 'x_1599224_incident.agent'
                                }
                            }
                            contains: {
                                id: '2caa8c55aa194c809716d3e2e04f899f'
                                key: {
                                    name: 'x_1599224_incident.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '7b479aac3b3242718cc17bdf8d464f81'
                        deleted: true
                        key: {
                            role: {
                                id: '1b108ec296fc4225bab689703a9a4c60'
                                key: {
                                    name: 'x_1599224_incident.admin'
                                }
                            }
                            contains: {
                                id: '2caa8c55aa194c809716d3e2e04f899f'
                                key: {
                                    name: 'x_1599224_incident.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7b93cec8a3234bf2950b4a5e1c7a9b59'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_team_rating'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '8816e6ab12e4433cb27f497652356771'
                        deleted: true
                        key: {
                            name: 'x_1599224_incident.agent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '889597564d7f4a4c8ac5a1aceaa4d28b'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_breach_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8db79ea409604ac0920dfd9de8291def'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_agent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96141d72913a4251849f6987503c5ffd'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_total_rating'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96e6364315c741fcb655e50053c38ac8'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9796b033b96a4401ba5ac9e6a21a8caa'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_rating_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'a2fa810d08c14593a885ab845280c562'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a333cd795b2c4df8b588e90c17d69e8a'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b345f72e1cdd49bfa1714200fb7771c4'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_breached_sla_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3654114c1bb430495974f95d8c9d636'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_team_rating'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b3e6b596f996432d84b02632095a5294'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_status'
                            value: 'breached'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b961df1c5dba452abfd596816daa1692'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_average_rating'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ba4b32f1533345d9a1c17c9145b4080f'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_assigned_agent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'c012a47ef4404b7c88fe32e013364462'
                        deleted: true
                        key: {
                            role: {
                                id: '1b108ec296fc4225bab689703a9a4c60'
                                key: {
                                    name: 'x_1599224_incident.admin'
                                }
                            }
                            contains: {
                                id: '8816e6ab12e4433cb27f497652356771'
                                key: {
                                    name: 'x_1599224_incident.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c43c53d57f304b69b0bd6214a8dc9d8d'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_incident'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cbbcd0c4129e4c1fac00a4a55125ff6d'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_team'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ceb80fca705a4925be611401a6395c89'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_customer_satisfaction'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ceff94f860bf45669f6d8ae26ba37f69'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_month_year'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cfb9200a9327422890c29bfe760781f6'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_assigned_agent'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cfeb005f15974346bc7527584a51bb2e'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd15ce496dca04375b7209afa0074e275'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_last_survey_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd910a8017cde4d2b8ec2f565a6232ad9'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_status'
                            value: 'met'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'db45fd47d58b4f55bb6675811f778b47'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_last_survey_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e2280b0625ac4c74a2eef42cd4892d18'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e58d94c8fb3e41f2a85786bdd814166c'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_total_incidents'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5e25e6968aa4a05913606cb26d17ca1'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'x_1599224_incident_monthly_count'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e80aad3ec8014efca298ce7a0c8c4ab2'
                        key: {
                            name: 'x_1599224_incident_team_performance'
                            element: 'x_1599224_incident_breached_sla_count'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ebda4cbde11d496abba20fb83abc8b91'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_due_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ee4f2e410b9947a2a603fb34138b26b4'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f444fefe71e64846b7a7d2653c56535b'
                        key: {
                            name: 'x_1599224_incident_sla_tracking'
                            element: 'x_1599224_incident_sla_status'
                            value: 'approaching'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f82a9f51e6f24a59bdb264506fc880f7'
                        key: {
                            name: 'x_1599224_incident_agent_rating'
                            element: 'NULL'
                        }
                    },
                ]
            }
        }
    }
}
